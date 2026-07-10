import { db, DB_ID, NOTIFICATIONS_TABLE_ID, Query } from "@/lib/appwrite";
import { Notifications } from "@/types/appwrite";

export async function getUserNotifications(userId: string) {
  const res = await db.listRows<Notifications>({
    databaseId: DB_ID,
    tableId: NOTIFICATIONS_TABLE_ID,
    queries: [Query.equal("userId", userId), Query.orderDesc("$createdAt")],
  });
  return res.rows;
}

export async function markNotificationRead(id: string) {
  return db.updateRow<Notifications>({
    databaseId: DB_ID,
    tableId: NOTIFICATIONS_TABLE_ID,
    rowId: id,
    data: { isRead: true },
  });
}
