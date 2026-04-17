import "react-native-url-polyfill/auto";

import { Account, Avatars, Client } from "react-native-appwrite";

type AppwriteClient = Client & {
  ping: () => Promise<Response>;
};

const baseClient = new Client()
  .setProject("69df6327002a71be491d")
  .setEndpoint("https://fra.cloud.appwrite.io/v1");

export const client: AppwriteClient = Object.assign(baseClient, {
  ping: () => fetch(`${baseClient.config.endpoint}/health`),
});

export const account = new Account(client);
export const avatars = new Avatars(client);
