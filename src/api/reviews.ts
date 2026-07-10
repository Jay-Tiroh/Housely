import {
  db,
  DB_ID,
  ID,
  Permission,
  Query,
  REVIEWS_TABLE_ID,
  Role,
} from "@/lib/appwrite";
import { Reviews } from "@/types/appwrite";

export async function createReview(data: {
  listingId: string;
  userId: string;
  bookingId?: string | null;
  rating: number;
  comment: string;
}) {
  return db.createRow<Reviews>({
    databaseId: DB_ID,
    tableId: REVIEWS_TABLE_ID,
    rowId: ID.unique(),
    data: { ...data, bookingId: data.bookingId ?? null },
    permissions: [
      Permission.read(Role.any()),
      Permission.update(Role.user(data.userId)),
    ],
  });
}

export async function getListingReviews(listingId: string) {
  const res = await db.listRows<Reviews>({
    databaseId: DB_ID,
    tableId: REVIEWS_TABLE_ID,
    queries: [
      Query.equal("listingId", listingId),
      Query.orderDesc("$createdAt"),
    ],
  });
  return res.rows;
}
