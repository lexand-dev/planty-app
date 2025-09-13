import { useFonts } from "expo-font";
import * as QuickActions from "expo-quick-actions";
import { RouterAction, useQuickActionRouting } from "expo-quick-actions/router";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";

export default function RootLayout() {
  useQuickActionRouting();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    QuickActions.setItems<RouterAction>([
      {
        title: "Add a plant",
        icon: Platform.OS === "ios" ? "symbol:leaf" : "leaf",
        id: "0",
        params: { href: "/new" },
      },
    ]);
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false, animation: "fade" }}
      />
      <Stack.Screen
        name="onboarding"
        options={{
          headerTitle: "Welcome Aboard",
          headerShown: false,
          animation: "fade",
        }}
      />
      <Stack.Screen
        name="new"
        options={{
          headerTitle: "New Plant",
          animation: "fade",
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
