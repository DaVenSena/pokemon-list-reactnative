/* eslint-disable import/no-unresolved */
import { Tabs } from "expo-router";

export default function HomeTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "#8E8E93",
      }}
    >
      <Tabs.Screen name="pokemonList" options={{ title: "Explorar" }} />
    </Tabs>
  );
}
