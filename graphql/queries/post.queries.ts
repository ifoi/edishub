import { gql } from '@apollo/client'

export const GET_POSTS = gql`
  query GetPosts {
    posts(first: 20) { nodes { id title content } }
  }
`;

export const GET_POSTS_BY_TAXONOMY = gql`
query postByTaxonomy{
    posts(
      where: {
        taxQuery: {
          relation: OR,
          taxArray: [
            {
              terms: ["graphql"],
              taxonomy: CATEGORY,
              operator: IN,
              field: SLUG
            },
            {
              terms: ["wordpress"],
              taxonomy: POST_TAG,
              operator: IN,
              field: SLUG
            }
          ]
        }
        }
    ){
      edges{
        cursor
        node{
          id
          postId
          link
          date
        }
      }
    }
  }
`