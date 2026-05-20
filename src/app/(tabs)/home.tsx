import Promo from "@/components/tabs/home/Promo";
import RecommendedSection from "@/components/tabs/home/Recommended";
import SearchBar from "@/components/tabs/home/SearchBar";

import React from "react";
import { StyleSheet, View } from "react-native";

const Home = () => {
  return (
    <View style={styles.container}>
      <SearchBar />
      <Promo />
      <RecommendedSection />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    alignItems: "center",
    gap: 22,
  },
});
