import ApartmentItem from "@/components/general/ApartmentItem";
import Spacer from "@/components/general/Spacer";
import ThemedHeader from "@/components/navigation/ThemedHeader";
import { ApartmentSkeleton } from "@/components/tabs/home/ApartmentSkeleton";
import { Themes } from "@/constants/Themes";
import { Colors } from "@/constants/Tokens";
import { useListings } from "@/hooks/useListings";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const SKELETON_PLACEHOLDERS = Array.from(
  { length: 6 },
  (_, i) => `skeleton-${i}`,
);

const TITLEMAP = {
  recommended: "Recommended",
  nearby: "Nearby",
  top: "Top",
  popular: "Popular for you",
};

const ListScreen = () => {
  const section = useLocalSearchParams().section as keyof typeof TITLEMAP;

  const { data, isLoading, isRefetching, refetch } = useListings();
  const listings = data || [];
  const recommended = listings
    ?.filter((listing) => listing.rating != null)
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 5);

  const DataMap = {
    recommended: recommended,
    nearby: listings,
    top: listings,
    popular: listings,
  };

  if (isLoading) {
    return (
      <FlashList
        style={{ flex: 1, backgroundColor: Colors.gray[25] }}
        showsVerticalScrollIndicator={false}
        data={SKELETON_PLACEHOLDERS}
        keyExtractor={(item) => item}
        renderItem={() => (
          <View style={Themes.wrapper}>
            <ApartmentSkeleton width="100%" />
          </View>
        )}
        ItemSeparatorComponent={() => <Spacer height={12} />}
      />
    );
  }

  return (
    <>
      <ThemedHeader variant="basic" title={TITLEMAP[section]} />
      <FlashList
        style={{ flex: 1, backgroundColor: Colors.gray[25] }}
        showsVerticalScrollIndicator={false}
        data={DataMap[section] || listings}
        keyExtractor={(listing) => listing.$id}
        renderItem={({ item }) => (
          <View style={Themes.wrapper}>
            <ApartmentItem listing={item} showFavorite />
          </View>
        )}
        ItemSeparatorComponent={() => <Spacer height={12} />}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </>
  );
};

export default ListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.gray[25],
  },
});
