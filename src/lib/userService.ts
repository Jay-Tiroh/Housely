
import type { UserProfile } from "@/store/userStore";
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { account, db, DB_ID, PROFILES_TABLE_ID } from "./appwrite";
import { Profiles } from "@/types/appwrite";

function toUserProfile(doc: Profiles): UserProfile {
  return {
    id: doc.userId,
    email: doc.email,
    username: doc.username,
    avatar: doc.avatar ?? undefined,
    fullName: doc.fullName ?? undefined,
    dateOfBirth: doc.dateOfBirth ?? undefined,
    location: doc.location ?? undefined,
  };
}

export async function fetchProfile(userId: string): Promise<UserProfile> {
  const result = await db.listRows<Profiles>({
    databaseId: DB_ID,
    tableId: PROFILES_TABLE_ID,
    queries: [Query.equal("userId", userId)],
  });
  if (result.rows.length === 0) throw new Error("Profile not found");
  return toUserProfile(result.rows[0]);
}

export async function createProfile(
  userId: string,
  email: string,
  username: string,
): Promise<void> {
  await db.createRow<Profiles>({
    databaseId: DB_ID,
    tableId: PROFILES_TABLE_ID,
    rowId: ID.unique(),
    data: { userId, email, username },
    permissions: [
      Permission.read(Role.user(userId)),
      Permission.update(Role.user(userId)),
    ],
  });
}

export async function updateProfile(
  userId: string,
  data: Partial<
    Pick<UserProfile, "username" | "avatar" | "fullName" | "dateOfBirth" | "location">
  >,
): Promise<UserProfile> {
  const result = await db.listRows<Profiles>({
    databaseId: DB_ID,
    tableId: PROFILES_TABLE_ID,
    queries: [Query.equal("userId", userId)],
  });
  if (result.rows.length === 0) throw new Error("Profile not found");
  const rowId = result.rows[0].$id;
  const updated = await db.updateRow<Profiles>({
    databaseId: DB_ID,
    tableId: PROFILES_TABLE_ID,
    rowId,
    data,
  });
  return toUserProfile(updated);
}

export async function loginUser(email: string, password: string) {
  await account.createEmailPasswordSession({ email, password });
  return account.get();
}

export async function logoutUser() {
  await account.deleteSession({ sessionId: "current" });
}
