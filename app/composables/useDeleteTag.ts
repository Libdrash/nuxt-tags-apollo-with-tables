import { DELETE_TAGS_MUTATION } from "~/graphql/queries/deleteTag"
import type { Reference } from "@apollo/client/core"
import type { ReadFieldFunction } from "@apollo/client/cache/core/types/common"

type DeleteTagResponse = {
  deleteTag: {
    id: string
  }
}

type DeleteTagVariables = {
  tagId: string
}

type CachedTagList = {
  items?: Reference[]
  pageSize?: number
  totalCount?: number
  totalPages?: number
}

type CachedTagListValue = CachedTagList | Reference | undefined

export const useDeleteTag = () => {
  const {
    mutate,
    loading: pending,
    error,
  } = useMutation<DeleteTagResponse, DeleteTagVariables>(
    DELETE_TAGS_MUTATION,
    () => ({
      update: (cache, { data }) => {
        const deletedTagId = data?.deleteTag?.id

        if (!deletedTagId) {
          return
        }

        console.log("[deleteTag] mutation result id:", deletedTagId)

        // Обновляем само поле Query.tags в ROOT_QUERY, чтобы и items, и counters
        // пересчитались в одном и том же cached объекте.
        cache.modify({
          id: "ROOT_QUERY",
          fields: {
            tags(
              existing: CachedTagListValue,
              { readField }: { readField: ReadFieldFunction },
            ) {
              const tagList = existing && "__ref" in existing ? {} : (existing ?? {})
              const existingItems = Array.isArray(tagList.items)
                ? tagList.items
                : []
              const nextItems = existingItems.filter(
                (itemRef: Reference) => {
                  const itemId = readField("id", itemRef)

                  return itemId != null && itemId !== deletedTagId
                },
              )

              if (nextItems.length === existingItems.length) {
                return tagList
              }

              const removedItemsCount = existingItems.length - nextItems.length
              const pageSize = Number(tagList.pageSize ?? nextItems.length)
              const nextTotalCount = Math.max(
                0,
                Number(tagList.totalCount ?? existingItems.length) - removedItemsCount,
              )
              const nextTotalPages = pageSize > 0
                ? Math.max(1, Math.ceil(nextTotalCount / pageSize))
                : Number(tagList.totalPages ?? 1)

              return {
                ...tagList,
                items: nextItems,
                totalCount: nextTotalCount,
                totalPages: nextTotalPages,
              }
            },
          },
        })

        // Удаляем саму сущность Tag из нормализованного cache после того, как список
        // уже пересчитан по ещё "живым" ссылкам.
        const cacheId = cache.identify({
          __typename: "Tag",
          id: deletedTagId,
        })

        if (cacheId) {
          cache.evict({ id: cacheId })
        }

        cache.gc()
      },
    }),
  )

  const deleteTag = async (tagId: string) => {
    return await mutate({ tagId })
  }

  return {
    deleteTag,
    error,
    pending,
  }
}
