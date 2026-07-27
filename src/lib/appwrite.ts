import {
  Account,
  Avatars,
  Client,
  ID,
  Permission,
  Query,
  Role,
  TablesDB,
} from "react-native-appwrite";
import "react-native-url-polyfill/auto";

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
export const LISTINGS_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_LISTINGS_TABLE_ID!;
export const BOOKINGS_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_BOOKINGS_TABLE_ID!;
export const REVIEWS_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_REVIEWS_TABLE_ID!;
export const NOTIFICATIONS_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_NOTIFICATIONS_TABLE_ID!;
export const MESSAGES_TABLE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_MESSAGES_TABLE_ID!;
export const FAVORITES_TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_FAVORITES_TABLE_ID!;
export { ID, Permission, Query, Role, TablesDB };
