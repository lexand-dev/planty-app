import { Image, useWindowDimensions } from "react-native";

export function PlantlyImage() {
  const { width } = useWindowDimensions();

  const imageSize = Math.min(width / 1.5, 300);

  return (
    <Image
      source={require("@/assets/images/plantly.png")}
      style={{ width: imageSize, height: imageSize }}
    />
  );
}
