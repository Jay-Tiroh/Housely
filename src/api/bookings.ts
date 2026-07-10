import {
  BOOKINGS_TABLE_ID,
  db,
  DB_ID,
  ID,
  Permission,
  Query,
  Role,
} from "@/lib/appwrite";
import { Bookings, BookingsStatus } from "@/types/appwrite";

export async function createBooking(data: {
  listingId: string;
  userId: string;
  startDate: string;
  endDate: string;
  amount: number;
}) {
  return db.createRow<Bookings>({
    databaseId: DB_ID,
    tableId: BOOKINGS_TABLE_ID,
    rowId: ID.unique(),
    data: { ...data, status: BookingsStatus.PENDING, paidAt: null },
    permissions: [
      Permission.read(Role.user(data.userId)),
      Permission.update(Role.user(data.userId)),
    ],
  });
}

export async function confirmBookingPayment(bookingId: string) {
  return db.updateRow<Bookings>({
    databaseId: DB_ID,
    tableId: BOOKINGS_TABLE_ID,
    rowId: bookingId,
    data: {
      status: BookingsStatus.CONFIRMED,
      paidAt: new Date().toISOString(),
    },
  });
}

export async function getUserBookings(userId: string, status?: BookingsStatus) {
  const queries = [
    Query.equal("userId", userId),
    Query.orderDesc("$createdAt"),
  ];
  if (status) queries.push(Query.equal("status", status));

  const res = await db.listRows<Bookings>({
    databaseId: DB_ID,
    tableId: BOOKINGS_TABLE_ID,
    queries,
  });
  return res.rows;
}
