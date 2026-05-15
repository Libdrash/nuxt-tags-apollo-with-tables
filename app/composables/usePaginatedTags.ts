import { PAGINATED_TAGS_QUERY } from "~/graphql/queries/paginatedTags";

export type Tag = {
  id: string;
  name: string;
};

export type TagPage = {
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

type UsePaginatedTagsResult = {
  result: Ref<TagsResponse | undefined>;
  loading: Ref<boolean>;
  error: ComputedRef<Error | null>;
  tags: ComputedRef<Tag[]>;
  currentPage: ComputedRef<number>;
  totalPages: ComputedRef<number>;
  totalCount: ComputedRef<number>;
  hasMore: ComputedRef<boolean>;
  loadMorePending: Ref<boolean>;
  loadMore: () => Promise<void>;
  refetch: () => Promise<unknown>;
};

// SSR + Apollo cache: список целиком живёт в Apollo cache, а не в local refs.
export const usePaginatedTags = (
  options: PaginatedTagsOptions = {},
): UsePaginatedTagsResult => {
  const initialPage = options.page ?? 1;
  const pageSize = options.pageSize ?? 10;
  const loadMorePending = ref(false);
  // useQuery здесь инициализирует SSR-prefetch и потом продолжает жить на клиенте.
  const { result, loading, error, fetchMore, refetch } = useQuery<TagsResponse>(
    PAGINATED_TAGS_QUERY,
    () => ({
      page: initialPage,
      pageSize,
    }),
    {
      prefetch: true,
      fetchPolicy: "cache-first",
      notifyOnNetworkStatusChange: true,
      keepPreviousResult: true,
    },
  );

  // Все вычисления читают прямо из query result, который синхронизирован с cache.
  const tagPage = computed(() => result.value?.tags);
  const tags = computed(() => tagPage.value?.items ?? []);
  const currentPage = computed(() => tagPage.value?.page ?? initialPage);
  const totalPages = computed(() => tagPage.value?.totalPages ?? 1);
  const totalCount = computed(() => tagPage.value?.totalCount ?? 0);
  const hasMore = computed(() => currentPage.value < totalPages.value);
  const refetchTags = async (): Promise<unknown> => {
    return await (refetch?.() ?? Promise.resolve(null));
  };

  const loadMore = async () => {
    if (loading.value || loadMorePending.value || !hasMore.value) {
      return;
    }

    loadMorePending.value = true;

    try {
      // Следующая страница склеится с предыдущими через merge в apollo/default.ts.
      await fetchMore({
        variables: {
          page: currentPage.value + 1,
          pageSize,
        },
      });
    } finally {
      loadMorePending.value = false;
    }
  };

  return {
    currentPage,
    error: computed(() => error.value ?? null),
    hasMore,
    loadMore,
    loadMorePending,
    loading,
    refetch: refetchTags,
    result,
    tags,
    totalCount,
    totalPages,
  };
};
