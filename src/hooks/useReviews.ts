import { createReview, getListingReviews } from "@/api/reviews";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useListingReviews(listingId: string) {
  return useQuery({
    queryKey: ["reviews", listingId],
    queryFn: () => getListingReviews(listingId),
    enabled: !!listingId,
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createReview,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["reviews", variables.listingId],
      });
      // rating on the listing itself may change too, if you're denormalizing an avg
      queryClient.invalidateQueries({
        queryKey: ["listings", variables.listingId],
      });
    },
  });
}
