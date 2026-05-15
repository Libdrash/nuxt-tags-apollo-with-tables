export const PAGINATED_TAGS_QUERY = gql`
  query GetTags($page: Int, $pageSize: Int) {
    tags(page: $page, pageSize: $pageSize) {
      items {
        id
        name
      }
      page
      pageSize
      totalCount
      totalPages
    }
  }
`
