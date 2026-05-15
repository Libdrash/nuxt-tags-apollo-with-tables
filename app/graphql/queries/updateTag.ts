export const UPDATE_TAG_MUTATION = gql`
  mutation UpdateTag($tagId: ID!, $input: UpdateTagInput!) {
    updateTag(tagId: $tagId, input: $input) {
      id
      name
    }
  }
`;
