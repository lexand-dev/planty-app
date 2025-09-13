import AntDesign from "@expo/vector-icons/AntDesign";
import { Link, Stack } from "expo-router";
import { Pressable } from "react-native";

function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "My Flowers",
          animation: "fade",
          headerTitleAlign: "center",
          headerRight: ({ tintColor }) => (
            <Link href="/new" asChild>
              <Pressable style={{ marginRight: 18 }} hitSlop={20}>
                <AntDesign name="pluscircleo" size={24} color={tintColor} />
              </Pressable>
            </Link>
          ),
        }}
      />
      <Stack.Screen
        name="plants/[plantId]"
        options={{
          animation: "slide_from_right",
          headerTitleAlign: "center",
        }}
      />
    </Stack>
  );
}

export default HomeLayout;
