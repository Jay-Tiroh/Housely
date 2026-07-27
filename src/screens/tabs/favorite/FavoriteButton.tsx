import React, { useRef } from 'react';
import { StyleSheet, View, Animated, Pressable } from 'react-native';
import Heart from "@/assets/icons/heart.svg";
import { useUserStore } from '@/store/userStore';
import { useToggleFavorite, useUserFavorites } from '@/hooks/useFavorites';
import { Colors } from '@/constants/Tokens';

const FavoriteButton = ({ listingId }: { listingId: string }) => {
  const { user } = useUserStore();
  const { data: favorites } = useUserFavorites(user!.id);
  const toggleFavorite = useToggleFavorite(user!.id);

  const favoriteRow = favorites?.find((f) => f.listingId === listingId);
  const isFavorited = !!favoriteRow;

  // Initialize the scale animation value
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // 1. Trigger the data mutation
    toggleFavorite.mutate({
      listingId,
      isFavorited,
      favoriteRowId: favoriteRow?.$id,
    });

    // 2. Trigger the "Pop" Spring Animation
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.3, // Scale up to 130%
        useNativeDriver: true,
        speed: 50,
        bounciness: 14,
      }),
      Animated.spring(scale, {
        toValue: 1, // Snap back to 100%
        useNativeDriver: true,
        speed: 50,
        bounciness: 10,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {/* Use Pressable for better touch handling without default opacity changes */}
      <Pressable onPress={handlePress}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <Heart
            width={isFavorited ? 25 : 24}
            height={isFavorited ? 25 : 24}
            fill={isFavorited ? Colors.error[400] : Colors.white}
            color={isFavorited ? Colors.white : Colors.error[400]}
          />
        </Animated.View>
      </Pressable>
    </View>
  );
};

export default FavoriteButton;

const styles = StyleSheet.create({
  container: {
    // Note: removed flex: 1 so the button doesn't unexpectedly stretch in lists
    justifyContent: 'center',
    alignItems: 'center',
  },
});
