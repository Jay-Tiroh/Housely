import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getUserFavorites, addFavorite, removeFavorite } from '@/api/favorites';

export function useUserFavorites(userId: string) {
  return useQuery({
    queryKey: ['favorites', userId],
    queryFn: () => getUserFavorites(userId),
    enabled: !!userId,
  });
}

export function useToggleFavorite(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ listingId, isFavorited, favoriteRowId }: {
      listingId: string;
      isFavorited: boolean;
      favoriteRowId?: string;
    }) => {
      if (isFavorited && favoriteRowId) {
        await removeFavorite(favoriteRowId);
      } else {
        await addFavorite(userId, listingId);
      }
    },
    onMutate: async ({ listingId, isFavorited }) => {
      await queryClient.cancelQueries({ queryKey: ['favorites', userId] });
      const previous = queryClient.getQueryData(['favorites', userId]);

      queryClient.setQueryData(['favorites', userId], (old: any[] = []) => {
        if (isFavorited) {
          return old.filter((f) => f.listingId !== listingId);
        }
        return [...old, { listingId, userId, $id: 'temp-' + listingId }];
      });

      return { previous };
    },
    onError: (_err, _vars, context) => {
      // roll back on failure
      queryClient.setQueryData(['favorites', userId], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites', userId] });
    },
  });
}
