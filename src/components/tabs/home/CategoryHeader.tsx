import { Colors, TextStyles } from "@/constants/Tokens";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CategoryHeaderProps = {
  name: string;
  onSeeAllPress: () => void;
};

const CategoryHeader = ({ name, onSeeAllPress }: CategoryHeaderProps) => {
  return (
    <View style={styles.header}>
      <Text
        style={[
          TextStyles.p2SemiBold,
          {
            color: Colors.gray[800],
          },
        ]}
      >
        {name}
      </Text>
      <Pressable onPress={onSeeAllPress} hitSlop={10}>
        <Text
          style={[
            TextStyles.label4Medium,
            {
              color: Colors.primary[700],
            },
          ]}
        >
          See all
        </Text>
      </Pressable>
    </View>
  );
};

export default CategoryHeader;

const styles = StyleSheet.create({
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
