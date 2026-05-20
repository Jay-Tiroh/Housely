import ThemedHeader from "@/components/navigation/ThemedHeader";
import { TAB_BAR_STYLES, TAB_CONFIG } from "@/constants/configs/tabs.config";
import { Tabs } from "expo-router";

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
            title,
            tabBarIcon: ({ focused, color }) => (
              <Icon height={iconSize} width={iconSize} color={color} />
            ),
            header: () => (
              <ThemedHeader title={header?.title} variant={header?.variant} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
