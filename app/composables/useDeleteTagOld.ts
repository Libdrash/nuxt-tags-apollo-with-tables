import { DELETE_TAGS_MUTATION } from "~/graphql/queries/deleteTag"

type DeleteTagResponse = {
  deleteTag: {
    id: string
  }
}

// OLD: stable explicit version via clients.default.mutate(...)
export const useDeleteTagOld = () => {
  const { clients } = useApollo()
  const pending = ref(false)
  const error = ref<Error | null>(null)

  const deleteTag = async (tagId: string) => {
    const client = clients?.default

    if (!client) {
      throw new Error("Apollo default client is not available")
    }

    pending.value = true
    error.value = null

    try {
      const response = await client.mutate<DeleteTagResponse>({
        mutation: DELETE_TAGS_MUTATION,
        variables: {
          tagId,
        },
        update: (cache) => {
          cache.evict({ fieldName: "tags" })
          cache.gc()
        },
      })

      return response.data
    } catch (cause) {
      error.value = cause instanceof Error
        ? cause
        : new Error("Failed to delete tag")
      throw error.value
    } finally {
      pending.value = false
    }
  }

  return {
    deleteTag,
    error,
    pending,
  }
}
