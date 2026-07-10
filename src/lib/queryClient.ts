// lib/queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 min — data considered fresh, won't auto-refetch
      gcTime: 1000 * 60 * 30, // 30 min — how long unused data stays cached
      retry: 2,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0, // don't auto-retry writes (bookings, messages) — avoid duplicate creates
    },
  },
});
