import {
  db,
  DB_ID,
  ID,
  MESSAGES_TABLE_ID,
  Permission,
  Query,
  Role,
} from "@/lib/appwrite";
import { Messages } from "@/types/appwrite";

export async function sendMessage(data: {
  conversationId: string;
  senderId: string;
  receiverId: string;
  text: string;
}) {
  return db.createRow<Messages>({
    databaseId: DB_ID,
    tableId: MESSAGES_TABLE_ID,
    rowId: ID.unique(),
    data: { ...data, readAt: null },
    permissions: [
      Permission.read(Role.user(data.senderId)),
      Permission.read(Role.user(data.receiverId)),
    ],
  });
}

export async function getConversationMessages(conversationId: string) {
  const res = await db.listRows<Messages>({
    databaseId: DB_ID,
    tableId: MESSAGES_TABLE_ID,
    queries: [
      Query.equal("conversationId", conversationId),
      Query.orderAsc("$createdAt"),
    ],
  });
  return res.rows;
}
