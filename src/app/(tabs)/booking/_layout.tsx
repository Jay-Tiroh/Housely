import ThemedHeader from "@/components/navigation/ThemedHeader";
import { Stack } from "expo-router";
import React from "react";

const Layout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          header: () => <ThemedHeader variant="basic" title="Booking" />,
        }}
      />
    </Stack>
  );
};

export default Layout;
