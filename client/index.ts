
import { GraphQLClient } from 'graphql-request';

const API_URL = process.env.EXPO_PUBLIC_APP_URL ?? "http://localhost:4000/graphql";

export const client = new GraphQLClient(API_URL);

