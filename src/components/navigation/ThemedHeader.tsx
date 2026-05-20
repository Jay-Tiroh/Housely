import Chat from "@/assets/icons/chat.svg";
import Heart from "@/assets/icons/heart.svg";
import NotificationBell from "@/assets/icons/notification.svg";
import { Colors, TextStyles } from "@/constants/Tokens";
import { HeaderProps } from "@/constants/types/navigation";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const ThemedHeader = ({ title, variant }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top + 5 }]}>
      {variant === "home" && <Location />}
      {variant !== "home" && (
        <FontAwesome6
          name="arrow-left"
          size={24}
          color={Colors.grayNeutral[800]}
        />
      )}
      {variant !== "home" && (
        <Text
          style={[TextStyles.p2SemiBold, { color: Colors.grayNeutral[800] }]}
        >
          {title}
        </Text>
      )}
      {variant === "basic" && <View />}
      {variant === "home" && <Right1 />}
      {variant === "details" && <Right2 />}
    </View>
  );
};

const Location = () => {
  return (
    <View
      style={{
        height: 44,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Text
          style={[TextStyles.label4Medium, { color: Colors.grayNeutral[400] }]}
        >
          Location
        </Text>
        <Entypo name="chevron-down" size={16} color={Colors.primary[700]} />
      </View>
      <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
        <FontAwesome5
          name="map-marker-alt"
          size={24}
          color={Colors.primary[700]}
        />
        <Text
          style={[
            TextStyles.label2SemiBold,
            { color: Colors.grayNeutral[800] },
          ]}
        >
          Yogyakarta, Ind
        </Text>
      </View>
    </View>
  );
};
const Right1 = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
      }}
    >
      <View
        style={{
          height: 44,
          width: 44,
          borderRadius: 22,
          borderColor: Colors.grayNeutral[300],
          borderWidth: 1,
          position: "relative",

          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <NotificationBell width={24} height={24} style={{}} />
        <View
          style={{
            backgroundColor: Colors.error[500],
            width: 6,
            height: 6,
            borderRadius: 3,
            position: "absolute",
            top: 7,
            right: 8,
          }}
        />
      </View>
      <View
        style={{
          height: 44,
          width: 44,
          borderRadius: 22,
          borderColor: Colors.grayNeutral[300],
          borderWidth: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Chat width={24} height={24} style={{}} />
      </View>
    </View>
  );
};
const Right2 = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        gap: 12,
        alignItems: "center",
      }}
    >
      <MaterialCommunityIcons
        name="share-variant-outline"
        size={24}
        color={Colors.grayNeutral[800]}
      />
      <Heart width={24} height={24} color={Colors.grayNeutral[800]} />
    </View>
  );
};

export default ThemedHeader;

const styles = StyleSheet.create({
  container: {
    height: 90,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
    paddingHorizontal: 24,
  },
});
