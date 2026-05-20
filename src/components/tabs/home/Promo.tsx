import { Colors, TextStyles } from "@/constants/Tokens";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const Promo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.textContent}>
        <Text
          style={[
            TextStyles.p2SemiBold,
            {
              color: Colors.white,
            },
          ]}
        >
          {"GET YOUR 20% \nCASHBACK"}
        </Text>
        <Text
          style={[
            TextStyles.p4Regular,
            {
              color: Colors.grayNeutral[200],
            },
          ]}
        >
          *Expired 25 Aug 2022
        </Text>
      </View>
      <Image
        source={require("@/assets/images/home/building.png")}
        style={{ width: 100, zIndex: 10 }}
      />
      <View style={styles.yellowBg} />
    </View>
  );
};

export default Promo;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 110,
    borderRadius: 16,
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primary[900],
    paddingLeft: 16,
    position: "relative",
    overflow: "hidden",
  },
  textContent: {
    gap: 12,
  },
  yellowBg: {
    width: 148,
    height: 147,
    borderRadius: 100,
    backgroundColor: Colors.warning[400],
    position: "absolute",
    bottom: 0,
    right: -10,
  },
});
