import "react-native-url-polyfill/auto";

import { Account, Avatars, Client, TablesDB } from "react-native-appwrite";

type AppwriteClient = Client & {
  ping: () => Promise<Response>;
};

const baseClient = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

export const client: AppwriteClient = Object.assign(baseClient, {
  ping: () => fetch(`${baseClient.config.endpoint}/health`),
});

export const account = new Account(client);
export const avatars = new Avatars(client);
export const db = new TablesDB(client);
export const DB_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
export const PROFILES_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_PROFILES_TABLE_ID!;
