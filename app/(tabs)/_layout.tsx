import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { Link, Redirect, Tabs } from "expo-router";
import React from "react";
import { Platform, Pressable } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { useUserStore } from "@/store/userStore";
import { theme } from "@/theme";
import AntDesign from "@expo/vector-icons/AntDesign";

export default function TabLayout() {
  const hasFinishedOnboarding = useUserStore(
    (state) => state.hasFinishedOnboarding
  );

  if (!hasFinishedOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.colorGreen,
        tabBarButton: HapticTab, // Add haptic feedback to tab presses
        tabBarBackground: TabBarBackground,
        headerTitleAlign: "center",
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: "absolute",
          },
          default: {},
        }),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          animation: "fade",
          tabBarIcon: ({ color, size }) => (
            <Entypo size={size} name="leaf" color={color} />
          ),
          headerRight: ({ tintColor }) => (
            <Link href="/new" asChild>
              <Pressable style={{ marginRight: 18 }} hitSlop={20}>
                <AntDesign name="pluscircleo" size={24} color={tintColor} />
              </Pressable>
            </Link>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Feather size={size} name="user" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
