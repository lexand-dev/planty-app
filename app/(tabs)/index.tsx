import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function HomeScreen() {
  return (
    <ThemedView
      style={{
        padding: 16,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ThemedText style={{ fontSize: 24, fontWeight: "400", marginBottom: 16 }}>
        Welcome to the Plantly App!
      </ThemedText>
    </ThemedView>
  );
}
