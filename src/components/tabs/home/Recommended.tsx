import Heart from "@/assets/icons/heart.svg";
import Skeleton from "@/components/general/Skeleton";
import CategoryHeader from "@/components/tabs/home/CategoryHeader";
import { Colors, TextStyles } from "@/constants/Tokens";
import { formatAmount } from "@/helpers/utility";
import { Listings } from "@/types/appwrite";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CardProps = {
  title: string;
  location: string;
  price: number;
  imageUrl: string|undefined;
};

const FALLBACK_IMAGE = require("@/assets/images/home/rec-img1.png");
const Card = ({ title, location, price, imageUrl }: CardProps) => {
  // Track if the network image failed to load
    const [hasError, setHasError] = React.useState(false);

    // If we have a URL and no errors yet, try the network image.
    // Otherwise, default to the local fallback.
    const imageSrc = (imageUrl && !hasError)
      ? { uri: imageUrl }
      : FALLBACK_IMAGE;
  return (
    <ImageBackground
      source={imageSrc}
      style={styles.card}
      imageStyle={styles.image}
      onError={() => setHasError(true)}
    >
      {/* content */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: Colors.white,
          borderRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 6,
          minWidth: 80,
          alignSelf: "flex-end",
        }}
      >
        <Text
          style={[
            TextStyles.label4Bold,
            {
              color: Colors.primary[700],
            },
          ]}
        >
          ${formatAmount(price)}
        </Text>
        <Text
          style={[
            TextStyles.label5Regular,
            {
              color: Colors.gray[400],
            },
          ]}
        >
          /month
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <View
          style={{
            gap: 2,
            width: 150,
          }}
        >
          <Text
            style={[
              TextStyles.p2SemiBold,
              {
                color: Colors.white,
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Feather name="map-pin" size={16} color={Colors.gray[300]} />
            <Text
              style={[
                TextStyles.p4Regular,
                {
                  color: Colors.gray[300],
                },
              ]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {location}
            </Text>
          </View>
        </View>

        {/* heart */}
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 20,
            backgroundColor: Colors.white,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Heart
            color={Colors.white}
            fill={Colors.error[500]}
            width={16}
            style={{ marginLeft: 0.8, marginTop: 1, flex: 1 }}
          />
        </View>
      </View>

      <LinearGradient
        colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.7)"]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
    </ImageBackground>
  );
};

const CardSkeleton = () => (
  <View style={[styles.card, styles.skeletonCard]}>
    <Skeleton
      width={80}
      height={26}
      borderRadius={8}
      style={{ alignSelf: "flex-end" }}
    />

    <View
      style={{
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{ gap: 6, width: 150 }}>
        <Skeleton height={16} width="80%" />
        <Skeleton height={12} width="60%" />
      </View>
      <Skeleton width={24} height={24} borderRadius={20} />
    </View>
  </View>
);

const RecommendedSection = ({
  listings,
}: {
  listings: Listings[] | undefined;
}) => {
  const isLoading = listings === undefined;

  const recommended = listings
    ?.filter((listing) => listing.rating != null)
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 5);

  const router = useRouter();
  const handleSeeAllPress = () => {
    router.navigate("/(tabs)/home/list?section=recommended");
  };

  return (
    <View style={styles.container}>
      <CategoryHeader name="Recommended" onSeeAllPress={handleSeeAllPress} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 16 }}
      >
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))
          : recommended?.map((item, index) => {
            const imageUrl = item?.images?.[0];

            return (
              <Card
                key={index}
                title={item.title}
                price={item.price}
                location={item.location}
                imageUrl={imageUrl}
              />
            );
          })}</ScrollView>
    </View>
  );
};

export default RecommendedSection;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  card: {
    width: 224,
    height: 164,
    overflow: "hidden",
    position: "relative",
    borderRadius: 16,
    padding: 16,
    justifyContent: "space-between",
  },
  image: {
    borderRadius: 16,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  skeletonCard: {
    backgroundColor: Colors.gray[200],
  },
});
