import { CREATE_TAGS_MUTATION } from "~/graphql/queries/createTag"

type CreateTagInput = {
  name: string
}

type CreateTagResponse = {
  createTag: {
    id: string
    name: string
  }
}

// OLD: stable explicit version via clients.default.mutate(...)
export const useCreateTagOld = () => {
  const { clients } = useApollo()
  const router = useRouter()
  const pending = ref(false)
  const error = ref<Error | null>(null)

  const createTag = async (input: CreateTagInput) => {
    const client = clients?.default

    if (!client) {
      throw new Error("Apollo default client is not available")
    }

    pending.value = true
    error.value = null

    try {
      const response = await client.mutate<CreateTagResponse>({
        mutation: CREATE_TAGS_MUTATION,
        variables: {
          input,
        },
        update: (cache) => {
          cache.evict({ fieldName: "tags" })
          cache.gc()
        },
      })

      await router.push("/")

      return response.data
    } catch (cause) {
      error.value = cause instanceof Error
        ? cause
        : new Error("Failed to create tag")
      throw error.value
    } finally {
      pending.value = false
    }
  }

  return {
    createTag,
    error,
    pending,
  }
}
