import React from "react";
import { StyleSheet, View } from "react-native";

const Spacer = ({ height, width }: { height?: number; width?: number }) => {
  return <View style={{ height: height, width: width }}></View>;
};

export default Spacer;

const styles = StyleSheet.create({});
