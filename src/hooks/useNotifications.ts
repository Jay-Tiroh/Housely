import {
  getUserNotifications,
  markNotificationRead,
} from "@/api/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useUserNotifications(userId: string) {
  return useQuery({
    queryKey: ["notifications", userId],
    queryFn: () => getUserNotifications(userId),
    enabled: !!userId,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
