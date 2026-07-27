import { db, DB_ID, FAVORITES_TABLE_ID, ID, Permission, Role, Query } from '@/lib/appwrite';
import type { Favorites } from '@/types/appwrite'; // regenerate via `appwrite types ./types` after creating this table

export async function getUserFavorites(userId: string) {
  const res = await db.listRows<Favorites>({
    databaseId: DB_ID,
    tableId: FAVORITES_TABLE_ID,
    queries: [Query.equal('userId', userId), Query.limit(100)],
  });
  return res.rows; // each row has listingId + $id (needed to delete later)
}

export async function addFavorite(userId: string, listingId: string) {
  return db.createRow<Favorites>({
    databaseId: DB_ID,
    tableId: FAVORITES_TABLE_ID,
    rowId: ID.unique(),
    data: { userId, listingId },
    permissions: [
      Permission.read(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ],
  });
}

export async function removeFavorite(favoriteRowId: string) {
  return db.deleteRow({
    databaseId: DB_ID,
    tableId: FAVORITES_TABLE_ID,
    rowId: favoriteRowId,
  });
}
