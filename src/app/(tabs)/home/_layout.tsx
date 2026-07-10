import ThemedHeader from "@/components/navigation/ThemedHeader";
import { Colors } from "@/constants/Tokens";
import { Stack } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        contentStyle: {
          backgroundColor: Colors.gray[25],
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          header: () => <ThemedHeader variant="home" />,
        }}
      />
      <Stack.Screen
        name="popular"
        options={{
          header: () => <ThemedHeader variant="basic" title="Popular" />,
        }}
      />
      <Stack.Screen name="list" options={{ headerShown: false }} />
    </Stack>
  );
};

export default Layout;
