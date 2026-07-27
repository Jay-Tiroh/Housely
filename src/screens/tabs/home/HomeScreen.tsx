import ApartmentItem from "@/components/general/ApartmentItem";
import EmptyState from "@/components/general/EmptyState";
import Spacer from "@/components/general/Spacer";
import { ApartmentSkeleton } from "@/components/tabs/home/ApartmentSkeleton";
import CategoryHeader from "@/components/tabs/home/CategoryHeader";
import Nearby from "@/components/tabs/home/Nearby";
import Promo from "@/components/tabs/home/Promo";
import RecommendedSection from "@/components/tabs/home/Recommended";
import SearchBar from "@/components/tabs/home/SearchBar";
import Top from "@/components/tabs/home/Top";
import { Themes } from "@/constants/Themes";
import { Colors } from "@/constants/Tokens";
import { useListings } from "@/hooks/useListings";
import { Listings } from "@/types/appwrite";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

type HomeListHeaderProps = {
  data?: Listings[];
  isLoading: boolean;
  onSeeAllPress: () => void;
};

// Defined OUTSIDE HomeScreen so its identity is stable across re-renders.
const HomeListHeader = React.memo(function HomeListHeader({
  data,
  isLoading,
  onSeeAllPress,
}: HomeListHeaderProps) {
  return (
    <>
      <View style={Themes.wrapper}>
        <SearchBar />
      </View>
      <Spacer height={11} />
      <View style={Themes.wrapper}>
        <Promo />
      </View>
      <Spacer height={11} />
      <View style={Themes.wrapper}>
        <RecommendedSection listings={data} />
      </View>
      <View style={[Themes.wrapper, { backgroundColor: Colors.white }]}>
        <Spacer height={11} />
        <Nearby data={data} isLoading={isLoading} />
        <Spacer height={11} />
      </View>
      <View style={Themes.wrapper}>
        <Top data={data} isLoading={isLoading} />
      </View>
      <Spacer height={11} />
      <View style={Themes.wrapper}>
        <CategoryHeader name="Popular for you" onSeeAllPress={onSeeAllPress} />
        <Spacer height={16} />
      </View>
    </>
  );
});
const SKELETON_PLACEHOLDERS = Array.from(
  { length: 6 },
  (_, i) => `skeleton-${i}`,
);

const HomeScreen = () => {
  const listings = useListings();
  const isLoading = listings.isLoading;
  const router = useRouter();

  const handleSeeAllPress = () => {
    console.log("See All button pressed");
    router.navigate("/(tabs)/home/list?section=popular");
  };

  const header = (
    <HomeListHeader
      data={listings?.data}
      isLoading={isLoading}
      onSeeAllPress={handleSeeAllPress}
    />
  );

  if (isLoading) {
    return (
      <FlashList
        style={{ flex: 1, backgroundColor: Colors.gray[25] }}
        showsVerticalScrollIndicator={false}
        data={SKELETON_PLACEHOLDERS}
        keyExtractor={(item) => item}
        ListHeaderComponent={header}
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
      ListHeaderComponent={header}
      ListEmptyComponent={()=>(<EmptyState/>)}
      renderItem={({ item }) => (
        <View style={Themes.wrapper}>
          <ApartmentItem listing={item} showFavorite />
        </View>
      )}
      ItemSeparatorComponent={() => <Spacer height={12} />}
      refreshing={listings.isRefetching}
      onRefresh={listings.refetch}
    />
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
});
