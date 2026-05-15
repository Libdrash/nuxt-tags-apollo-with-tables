export const DELETE_TAGS_MUTATION = gql`
  mutation DeleteTag($tagId: ID!) {
    deleteTag(tagId: $tagId) {
      id
    }
  }
`;
