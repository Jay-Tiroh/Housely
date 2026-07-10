import ApartmentItem from "@/components/general/ApartmentItem";
import Spacer from "@/components/general/Spacer";
import { ApartmentSkeleton } from "@/components/tabs/home/ApartmentSkeleton";
import CategoryHeader from "@/components/tabs/home/CategoryHeader";
import { Listings } from "@/types/appwrite";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

type NearbyProps = {
  data?: Listings[];
  isLoading?: boolean;
};

const SKELETON_PLACEHOLDERS = Array.from(
  { length: 4 },
  (_, i) => `skeleton-${i}`,
);

const Nearby = ({ data, isLoading }: NearbyProps) => {
  const router = useRouter();
  const handleSeeAllPress = () => {
    router.navigate("/(tabs)/home/list?section=recommended");
  };
  return (
    <View style={styles.container}>
      <CategoryHeader name="Nearby" onSeeAllPress={handleSeeAllPress} />
      <Spacer height={16} />
      {isLoading ? (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={SKELETON_PLACEHOLDERS}
          keyExtractor={(id) => id}
          renderItem={() => <ApartmentSkeleton />}
          ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        />
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={data}
          keyExtractor={(listing) => listing.$id}
          renderItem={({ item }) => (
            <View style={{ width: 240 }}>
              <ApartmentItem listing={item} />
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        />
      )}
    </View>
  );
};

export default Nearby;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
