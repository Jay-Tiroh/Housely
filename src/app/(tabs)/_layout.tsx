import { TAB_BAR_STYLES, TAB_CONFIG } from "@/constants/configs/tabs.config";
import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabLayout() {
  const {
    activeTintColor,
    inactiveTintColor,
    tabBarStyle,
    tabBarLabelStyle,
    iconSize,
  } = TAB_BAR_STYLES;

  return (
    <Tabs
      screenOptions={{
        // headerShown: false,
        tabBarActiveTintColor: activeTintColor,
        tabBarInactiveTintColor: inactiveTintColor,
        tabBarStyle,
        tabBarLabelStyle,
        sceneStyle: { backgroundColor: "#FFFFFF" },
      }}
    >
      {TAB_CONFIG.map(({ name, title, icon: Icon, header }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            headerShown: false,
            title,
            tabBarIcon: ({ focused, color }) => (
              <View
                style={{
                  paddingTop: 8,
                  borderTopWidth: focused ? 2.5 : 0,
                  borderTopColor: focused ? activeTintColor : "transparent",
                }}
              >
                <Icon height={iconSize} width={iconSize} color={color} />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
