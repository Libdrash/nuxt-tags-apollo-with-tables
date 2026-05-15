type CacheTagPage = {
  items: unknown[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
  totalPages?: number;
};

type MergeContext = {
  args?: {
    page?: number;
    pageSize?: number;
  };
};

export default {
  httpEndpoint: "http://localhost:4000/graphql",
  inMemoryCacheOptions: {
    typePolicies: {
      Tag: {
        keyFields: ["id"],
      },
      Query: {
        fields: {
          tags: {
            keyArgs: ["pageSize"],
            merge: (
              existing: CacheTagPage = { items: [] },
              incoming: CacheTagPage,
              { args }: MergeContext,
            ) => {
              const page = args?.page ?? incoming.page ?? 1;
              const size =
                args?.pageSize ??
                incoming.pageSize ??
                incoming.items?.length ??
                0;
              const start = Math.max((page - 1) * size, 0);
              const mergedItems: unknown[] = existing?.items
                ? existing.items.slice(0)
                : [];

              incoming.items.forEach((item: unknown, index: number) => {
                mergedItems[start + index] = item;
              });

              return {
                ...incoming,
                items: mergedItems,
              };
            },
          },
        },
      },
    },
  },
};
