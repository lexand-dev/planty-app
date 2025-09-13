import { PlantlyButton } from "@/components/PlantlyButton";
import { PlantlyImage } from "@/components/PlantlyImage";
import { useUserStore } from "@/store/userStore";
import { theme } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function OnboardingScreen() {
  const router = useRouter();
  const { toggleHadOnboarded } = useUserStore();

  const handlePress = () => {
    toggleHadOnboarded();
    router.replace("/");
  };

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.colorGreen, theme.colorAppleGreen, theme.colorLimeGreen]}
      style={styles.container}
    >
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Plantly</Text>
          <Text style={styles.subtitle}>
            Kepp your plants healthy and happy
          </Text>
        </View>
        <PlantlyImage />
        <PlantlyButton title="Get Started" onPress={handlePress} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "space-evenly", alignItems: "center" },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    marginHorizontal: 20,
    marginBottom: 20,
    color: theme.colorWhite,
  },
  subtitle: {
    fontSize: 24,
    fontFamily: "SpaceMono-Regular",
    fontWeight: "500",
    color: theme.colorWhite,
    textAlign: "center",
    marginHorizontal: 20,
  },
  button: { marginTop: 20 },
});
