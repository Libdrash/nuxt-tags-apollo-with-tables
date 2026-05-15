import { CREATE_TAGS_MUTATION } from "~/graphql/queries/createTag"
import { PAGINATED_TAGS_QUERY } from "~/graphql/queries/paginatedTags"

type CreateTagInput = {
  name: string
}

type CreateTagResponse = {
  createTag: {
    id: string
    name: string
  }
}

type CreateTagVariables = {
  input: CreateTagInput
}

type PaginatedTagsCacheResponse = {
  tags: {
    items: Array<{
      id: string
      name: string
    }>
    page: number
    pageSize: number
    totalCount: number
    totalPages: number
  }
}

const DEFAULT_TAGS_QUERY_VARIABLES = {
  page: 1,
  pageSize: 10,
}

type CachedTagList = {
  items?: Array<{
    id: string
    name: string
  }>
  pageSize?: number
  totalCount?: number
  totalPages?: number
}

const TAG_CACHE_FRAGMENT = gql`
  fragment TagCacheItem on Tag {
    id
    name
  }
`

export const useCreateTag = () => {
  const router = useRouter()

  const {
    mutate,
    loading: pending,
    error,
    onDone,
  } = useMutation<CreateTagResponse, CreateTagVariables>(
    CREATE_TAGS_MUTATION,
    () => ({
      update: (cache, { data }) => {
        const createdTag = data?.createTag

        if (!createdTag) {
          return
        }

        // Кладём созданный тег в нормализованный cache, чтобы detail pages и списки
        // могли ссылаться на одну и ту же сущность Tag.
        cache.writeFragment({
          data: createdTag,
          fragment: TAG_CACHE_FRAGMENT,
        })

        // Явно обновляем активную paginated query, чтобы список и counters
        // синхронно обновлялись на экране без ручного refetch.
        cache.updateQuery<PaginatedTagsCacheResponse>(
          {
            query: PAGINATED_TAGS_QUERY,
            variables: DEFAULT_TAGS_QUERY_VARIABLES,
          },
          (current) => {
            if (!current?.tags) {
              return current
            }

            const tagList: CachedTagList = current.tags
            const existingItems = Array.isArray(tagList.items)
              ? tagList.items
              : []
            const alreadyExists = existingItems.some(
              (item) => item.id === createdTag.id,
            )

            if (alreadyExists) {
              return current
            }

            const nextItems = [createdTag, ...existingItems]
            const pageSize = Number(tagList.pageSize ?? nextItems.length)
            const nextTotalCount = Number(tagList.totalCount ?? 0) + 1
            const nextTotalPages = pageSize > 0
              ? Math.max(1, Math.ceil(nextTotalCount / pageSize))
              : Number(tagList.totalPages ?? 1)

            return {
              tags: {
                ...current.tags,
                items: nextItems,
                totalCount: nextTotalCount,
                totalPages: nextTotalPages,
              },
            }
          },
        )

        cache.gc()
      },
    }),
  )

  // После успешного создания уходим на список, который уже возьмёт данные из cache.
  onDone(async () => {
    await router.push("/")
  })

  const createTag = async (input: CreateTagInput) => {
    return await mutate({ input })
  }

  return {
    createTag,
    error,
    pending,
  }
}
