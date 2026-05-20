import { Colors, TextStyles } from "@/constants/Tokens";
import Filter from "@assets/icons/filter.svg";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
const SearchBar = () => {
  return (
    <View style={styles.container}>
      <Feather name="search" size={24} color={Colors.primary[700]} />
      <TextInput
        placeholder="Search Property..."
        placeholderTextColor={Colors.grayNeutral[400]}
        style={styles.input}
      />
      <Filter />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.grayNeutral[300],
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  input: {
    ...TextStyles.p3Regular,
    width: "80%",
    color: Colors.grayNeutral[600],
  },
});
