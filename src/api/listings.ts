import { db, DB_ID, LISTINGS_TABLE_ID, Query } from "@/lib/appwrite";
import { Listings, ListingsCategory } from "@/types/appwrite";

export async function getListings(filters?: {
  category?: ListingsCategory;
  search?: string;
}) {
  const queries = [Query.orderDesc("$createdAt"), Query.limit(25)];
  if (filters?.category)
    queries.push(Query.equal("category", filters.category));
  if (filters?.search) queries.push(Query.search("title", filters.search));

  const res = await db.listRows<Listings>({
    databaseId: DB_ID,
    tableId: LISTINGS_TABLE_ID,
    queries,
  });
  return res.rows;
}

export async function getListingById(id: string) {
  return db.getRow<Listings>({
    databaseId: DB_ID,
    tableId: LISTINGS_TABLE_ID,
    rowId: id,
  });
}
