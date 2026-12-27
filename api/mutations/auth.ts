import { gql } from 'graphql-request';

export const SIGN_IN = gql`
  mutation SignIn($email: String!, $password: String!) {
    signIn(email: $email, password: $password) {
      accessToken refreshToken tokenId accessTokenExpires
      user { id email admin { firstname lastname birthday city } }
    }
  }
`;

export const LOGOUT = gql`
  mutation Logout($tokenId: String!) { logout(tokenId: $tokenId) }
`;
