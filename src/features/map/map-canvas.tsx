import { StyleSheet, View } from "react-native";
import { AppText as Text } from "@/components/app-text";
import type { MapCanvasProps } from "@/features/map/map-canvas-types";
import { colors } from "@/theme/tokens";

export default function MapCanvas(_props: MapCanvasProps) {
  return (
    <View style={styles.unsupported}>
      <Text style={styles.text}>A real map is not available on this platform.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  unsupported: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  text: {
    color: colors.forest,
    fontSize: 13,
    textAlign: "center",
  },
});
