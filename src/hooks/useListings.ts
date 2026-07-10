// hooks/useListings.ts
import { getListingById, getListings } from "@/api/listings";
import { ListingsCategory } from "@/types/appwrite";
import { useQuery } from "@tanstack/react-query";

export function useListings(filters?: {
  category?: ListingsCategory;
  search?: string;
}) {
  return useQuery({
    queryKey: ["listings", filters],
    queryFn: () => getListings(filters),
  });
}

export function useListing(id: string) {
  return useQuery({
    queryKey: ["listings", id],
    queryFn: () => getListingById(id),
    enabled: !!id,
  });
}
