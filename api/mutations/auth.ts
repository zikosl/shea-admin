import { gql } from "graphql-request";


export const UPDATE_PROFILE = gql`
    mutation updatePartnerProfile($companyName: String, $avatar: String, $longitude: Float, $latitude: Float, $address: String, $online: Boolean) {
        updatePartnerProfile(companyName: $companyName, avatar: $avatar, longitude: $longitude, latitude: $latitude, address: $address, online: $online) {
             user {
                id
                email
                phone
                partner {
                    companyName
                    online
                    avatar
                    longitude
                    latitude
                    address
                }
            }
            accessToken
            accessTokenExpires
            refreshToken
            tokenId
        }
    }
`

export const SIGN_IN = gql`
  mutation signIn($email: String!, $password: String!) {
    signIn(email: $email, password: $password) {
      accessToken
      refreshToken
      tokenId
      accessTokenExpires
      user {
        id
        email
        admin {
          firstname
          lastname
          birthday
          city
        }
      }
    }
  }
`;



export const LOGOUT = gql`
    mutation logout{
        logout 
    }
`

export const REFRESH_TOKEN = gql`
    mutation refreshToken($data: String!) {
        refreshToken(data: $token) {
            user {
                id
                email
                phone
                partner {
                    companyName
                    online
                    avatar
                    longitude
                    latitude
                    address
                }
            }
            accessToken
            accessTokenExpires
            refreshToken
            tokenId
        }
    }
`