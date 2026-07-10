import ThemedHeader from "@/components/navigation/ThemedHeader";
import { Colors } from "@/constants/Tokens";
import { Stack } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          contentStyle: {
            backgroundColor: Colors.gray[25],
          },
          header: () => <ThemedHeader variant="basic" title="Favorites" />,
        }}
      />
    </Stack>
  );
};

export default Layout;
