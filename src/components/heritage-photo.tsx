import { LinearGradient } from "expo-linear-gradient";
import {
  ImageBackground,
  StyleSheet,
  type ImageBackgroundProps,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, radii } from "@/theme/tokens";

type HeritagePhotoProps = {
  children?: ImageBackgroundProps["children"];
  image: ImageSourcePropType;
  imageLabel: string;
  resizeMode?: ImageBackgroundProps["resizeMode"];
  style?: StyleProp<ViewStyle>;
};

export function HeritagePhoto({
  children,
  image,
  imageLabel,
  resizeMode = "cover",
  style,
}: HeritagePhotoProps) {
  return (
    <ImageBackground
      accessible
      accessibilityLabel={imageLabel}
      imageStyle={styles.image}
      resizeMode={resizeMode}
      source={image}
      style={[styles.frame, style]}
    >
      <LinearGradient
        colors={["rgba(17, 35, 29, 0.02)", "rgba(17, 35, 29, 0.16)", "rgba(17, 35, 29, 0.88)"]}
        locations={[0, 0.46, 1]}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: colors.forest,
    borderRadius: radii.xl,
    overflow: "hidden",
  },
  image: {
    borderRadius: radii.xl,
  },
});
