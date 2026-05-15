import { PAGINATED_TAGS_QUERY } from "~/graphql/queries/paginatedTags";

type Tag = {
  id: string;
  name: string;
};

type TagPage = {
  items: Tag[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

type TagsResponse = {
  tags: TagPage;
};

type PaginatedTagsOptions = {
  page?: number;
  pageSize?: number;
};

const createEmptyTagPage = (page: number, pageSize: number): TagPage => ({
  items: [],
  page,
  pageSize,
  totalCount: 0,
  totalPages: 0,
});

// OLD2: SSR + local refs + explicit client.query/refetch source of truth.
export const usePaginatedTagsOld2 = async (
  options: PaginatedTagsOptions = {},
) => {
  const initialPage = options.page ?? 1;
  const pageSize = options.pageSize ?? 10;
  const loadMorePending = ref(false);
  const { clients } = useApollo();

  const asyncQuery = await useAsyncQuery<TagsResponse>(PAGINATED_TAGS_QUERY, {
    page: initialPage,
    pageSize,
  });

  const initialTagPage =
    asyncQuery.data.value?.tags ?? createEmptyTagPage(initialPage, pageSize);

  const tags = ref<Tag[]>([...initialTagPage.items]);
  const currentPage = ref(initialTagPage.page);
  const totalPages = ref(initialTagPage.totalPages);
  const totalCount = ref(initialTagPage.totalCount);
  const hasMore = computed(() => currentPage.value < totalPages.value);

  const replacePage = (pageData: TagPage) => {
    tags.value = [...pageData.items];
    currentPage.value = pageData.page;
    totalPages.value = pageData.totalPages;
    totalCount.value = pageData.totalCount;
  };

  const appendPage = (pageData: TagPage) => {
    tags.value = [...tags.value, ...pageData.items];
    currentPage.value = pageData.page;
    totalPages.value = pageData.totalPages;
    totalCount.value = pageData.totalCount;
  };

  const loadMore = async () => {
    if (asyncQuery.pending.value || loadMorePending.value || !hasMore.value) {
      return;
    }

    const client = clients?.default;

    if (!client) {
      throw new Error("Apollo default client is not available");
    }

    loadMorePending.value = true;

    try {
      const response = await client.query<TagsResponse>({
        query: PAGINATED_TAGS_QUERY,
        variables: {
          page: currentPage.value + 1,
          pageSize,
        },
        fetchPolicy: "network-only",
      });

      if (response.data?.tags) {
        appendPage(response.data.tags);
      }
    } finally {
      loadMorePending.value = false;
    }
  };

  const refetch = async () => {
    const client = clients?.default;

    if (!client) {
      throw new Error("Apollo default client is not available");
    }

    const response = await client.query<TagsResponse>({
      query: PAGINATED_TAGS_QUERY,
      variables: {
        page: initialPage,
        pageSize,
      },
      fetchPolicy: "network-only",
    });

    if (response.data?.tags) {
      replacePage(response.data.tags);
    }

    await asyncQuery.refresh();
  };

  return {
    currentPage: computed(() => currentPage.value),
    data: asyncQuery.data,
    error: asyncQuery.error,
    hasMore,
    loadMore,
    loadMorePending,
    loading: computed(() => asyncQuery.pending.value),
    refetch,
    tags: computed(() => tags.value),
    totalCount: computed(() => totalCount.value),
    totalPages: computed(() => totalPages.value),
  };
};
