import Spacer from "@/components/general/Spacer";
import { LocationSkeleton } from "@/components/tabs/home/BigSkeleton";
import CategoryHeader from "@/components/tabs/home/CategoryHeader";
import { Colors, TextStyles } from "@/constants/Tokens";
import { Listings } from "@/types/appwrite";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const LocationCard = ({ listing }: { listing: Listings }) => {
  const imageSource = listing?.images?.[0]
    ? { uri: listing.images[0] }
    : require("@/assets/images/home/nearby1.png");
  const [active, setActive] = React.useState(false);
  const toggleActive = () => setActive((prev) => !prev);
  return (
    <Pressable
      onPress={toggleActive}
      style={{
        flexDirection: "row",
        backgroundColor: active ? Colors.primary[700] : Colors.gray[25],
        borderRadius: 10,
        padding: 4,
        paddingRight: 8,
        gap: 8,
        borderWidth: 1,
        borderColor: active ? Colors.primary[700] : Colors.gray[300],
        alignItems: "center",
      }}
    >
      <View
        style={{
          overflow: "hidden",
          width: 80,
          height: 62,
          borderRadius: 6,
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        <View
          style={{
            width: 80,
            height: 62,
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            backgroundColor: active ? Colors.primary[200] : Colors.gray[200],
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        >
          <FontAwesome6
            name="image"
            size={24}
            color={active ? Colors.primary[600] : Colors.gray[400]}
          />
        </View>
        <Image source={imageSource} width={80} height={62} />
      </View>
      <Text
        style={[
          TextStyles.p4SemiBold,
          { color: active ? Colors.primary[50] : Colors.gray[400] },
        ]}
      >
        {listing.category}
      </Text>
    </Pressable>
  );
};

type TopProps = {
  data?: Listings[];
  isLoading?: boolean;
};

const SKELETON_PLACEHOLDERS = Array.from(
  { length: 5 },
  (_, i) => `skeleton-${i}`,
);

const Top = ({ data, isLoading }: TopProps) => {
  const router = useRouter();
  const handleSeeAllPress = () => {
    router.navigate("/(tabs)/home/list?section=top");
  };
  return (
    <View style={styles.container}>
      <CategoryHeader name="Top Locations" onSeeAllPress={handleSeeAllPress} />
      <Spacer height={16} />
      {isLoading ? (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={SKELETON_PLACEHOLDERS}
          keyExtractor={(id) => id}
          renderItem={() => <LocationSkeleton />}
          ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        />
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={data}
          keyExtractor={(listing) => listing.$id}
          renderItem={({ item }) => <LocationCard listing={item} />}
          ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        />
      )}
    </View>
  );
};

export default Top;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
