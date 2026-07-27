import ApartmentItem from "@/components/general/ApartmentItem";
import EmptyState from "@/components/general/EmptyState";
import Spacer from "@/components/general/Spacer";
import { ApartmentSkeleton } from "@/components/tabs/home/ApartmentSkeleton";
import { Themes } from "@/constants/Themes";
import { Colors } from "@/constants/Tokens";
import { useListings } from "@/hooks/useListings";
import { FlashList } from "@shopify/flash-list";
import React from "react";
import { StyleSheet, View } from "react-native";

const SKELETON_PLACEHOLDERS = Array.from(
  { length: 6 },
  (_, i) => `skeleton-${i}`,
);

const FavoriteScreen = () => {
  const listings = useListings();
  const isLoading = listings.isLoading;
  if (isLoading) {
    return (
      <FlashList
        style={{ flex: 1, backgroundColor: Colors.gray[25] }}
        showsVerticalScrollIndicator={false}
        data={SKELETON_PLACEHOLDERS}
        keyExtractor={(item) => item}
        renderItem={() => (
          <View style={Themes.wrapper}>
            <ApartmentSkeleton />
          </View>
        )}
        ItemSeparatorComponent={() => <Spacer height={12} />}
      />
    );
  }

  return (
    <FlashList
      style={{ flex: 1, backgroundColor: Colors.gray[25] }}
      showsVerticalScrollIndicator={false}
      data={listings?.data}
      keyExtractor={(listing) => listing.$id}
      renderItem={({ item }) => (
        <View style={Themes.wrapper}>
          <ApartmentItem listing={item} showFavorite />
        </View>
      )}

      ListEmptyComponent={() => <EmptyState />}
      ItemSeparatorComponent={() => <Spacer height={12} />}
      refreshing={listings.isRefetching}
      onRefresh={listings.refetch}
    />
  );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.gray[25],
  },
});
