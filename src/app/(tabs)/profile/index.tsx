import EmptyState from "@/components/general/EmptyState";
import React from "react";
import { StyleSheet, View } from "react-native";

const Profile = () => {
  return (
    <View style={styles.container}>
      <EmptyState/>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
