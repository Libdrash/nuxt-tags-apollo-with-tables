import { TAG_QUERY } from "~/graphql/queries/getTag";

export const useTag = (tagId: string) => {
  // Один тег тоже читаем из Apollo cache: SSR-prefetch на сервере, cache-first на клиенте.
  const { result, loading, error } = useQuery(
    TAG_QUERY,
    () => ({
      id: tagId,
    }),
    () => ({
      enabled: !!tagId,
      prefetch: true,
      fetchPolicy: "cache-first",
    }),
  );
  const tag = computed(() => result.value?.tag ?? null);

  return { tag, loading, error };
};
