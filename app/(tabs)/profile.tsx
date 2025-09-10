import { PlantlyButton } from "@/components/PlantlyButton";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function TabTwoScreen() {
  const router = useRouter();
  const { toggleHadOnboarded } = useUserStore();

  const handlePress = () => {
    toggleHadOnboarded();
    router.replace("/onboarding");
  };
  return (
    <View>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Explore Screen</Text>
      <PlantlyButton title="Go to Onboarding" onPress={handlePress} />
    </View>
  );
}
