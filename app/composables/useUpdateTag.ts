import { UPDATE_TAG_MUTATION } from "~/graphql/queries/updateTag";

type UpdateTagInput = {
  name: string;
};

type UpdateTagResponse = {
  updateTag: {
    id: string;
    name: string;
  };
};

type UpdateTagVariables = {
  input: UpdateTagInput;
  tagId: string;
};

export const useUpdateTag = () => {
  const router = useRouter();

  const {
    mutate,
    loading: pending,
    error,
    onDone,
  } = useMutation<UpdateTagResponse, UpdateTagVariables>(
    UPDATE_TAG_MUTATION,
    {},
  );

  // После update Apollo обновит нормализованную сущность Tag по id,
  // а список/страница редактирования дочитают новое имя из cache.
  onDone(async () => {
    await router.push("/");
  });

  const updateTag = async (input: UpdateTagInput, tagId: string) => {
    return await mutate({ input, tagId });
  };

  return {
    updateTag,
    error,
    pending,
  };
};
