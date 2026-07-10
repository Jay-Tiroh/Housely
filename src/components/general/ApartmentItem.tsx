import Heart from "@/assets/icons/heart.svg";
import { Colors, TextStyles } from "@/constants/Tokens";
import { formatAmount } from "@/helpers/utility";
import { Listings } from "@/types/appwrite";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
const ApartmentItem = ({
  listing,
  showFavorite,
}: {
  listing: Listings;
  showFavorite?: boolean;
}) => {
  const [favorited, setFavorited] = React.useState(false);
  const toggleFavorite = () => {
    setFavorited((prev) => !prev);
  };
  const imageSource = listing?.images?.[0]
    ? { uri: listing.images[0] }
    : require("@/assets/images/home/nearby1.png");
  return (
    // <View
    //   style={{
    //     flexDirection: "row",
    //   }}
    // >
    <View style={styles.container}>
      {/* image */}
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
            backgroundColor: Colors.gray[200],
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        >
          <FontAwesome6 name="image" size={24} color={Colors.gray[400]} />
        </View>
        <Image source={imageSource} width={80} height={62} />
      </View>

      {/* Text Content*/}
      <View
        style={{
          gap: 6,
          flex: 1,
        }}
      >
        {/* row 1*/}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 15,
          }}
        >
          <Text
            style={[
              TextStyles.label2SemiBold,
              {
                color: Colors.gray[800],
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {listing.title}
          </Text>

          {showFavorite && (
            <Heart
              width={favorited ? 25 : 24}
              height={favorited ? 25 : 24}
              fill={favorited ? Colors.error[400] : Colors.white}
              color={favorited ? Colors.white : Colors.error[400]}
              onPress={toggleFavorite}
            />
          )}
        </View>

        {/* row 2 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Feather name="map-pin" size={16} color={Colors.gray[400]} />
          <Text
            style={[
              TextStyles.label5Regular,
              {
                color: Colors.gray[400],
                lineHeight: 14,
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {listing.location}
          </Text>
        </View>

        {/* row 3 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <Text
            style={[
              TextStyles.label5SemiBold,
              {
                color: Colors.gray[800],
                lineHeight: 14,
              },
            ]}
          >
            ₦{formatAmount(listing.price)}/night
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
            }}
          >
            <FontAwesome name="star" size={12} color={Colors.warning[400]} />

            <Text
              style={[
                TextStyles.label5Bold,
                {
                  color: Colors.gray[800],
                  lineHeight: 14,
                },
              ]}
            >
              {listing.rating}
            </Text>
          </View>
        </View>
      </View>
    </View>

    // {/*</View>*/}
  );
};

export default ApartmentItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.gray[200],
    paddingBottom: 16,
  },
});
