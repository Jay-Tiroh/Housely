import { Stack } from "expo-router";
import React from "react";

const Authlayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="map" options={{ headerShown: false }} />
    </Stack>
  );
};

export default Authlayout;
