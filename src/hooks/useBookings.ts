import {
  confirmBookingPayment,
  createBooking,
  getUserBookings,
} from "@/api/bookings";
import { BookingsStatus } from "@/types/appwrite";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useUserBookings(userId: string, status?: BookingsStatus) {
  return useQuery({
    queryKey: ["bookings", userId, status],
    queryFn: () => getUserBookings(userId, status),
    enabled: !!userId,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBooking,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["bookings", variables.userId],
      });
    },
  });
}

export function useConfirmPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (bookingId: string) => confirmBookingPayment(bookingId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["bookings"] }),
  });
}
