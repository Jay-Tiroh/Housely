import FavoriteScreen from "@/screens/tabs/favorite/FavoriteScreen";
import React from "react";
import { StyleSheet } from "react-native";

const Favorite = () => {
  return <FavoriteScreen />;
};

export default Favorite;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
