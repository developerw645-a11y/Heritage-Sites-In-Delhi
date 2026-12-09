import { useRef, useState } from "react";
import { Image, PanResponder, Pressable, StyleSheet, View } from "react-native";
import { AppText as Text } from "@/components/app-text";
import { colors, radii } from "@/theme/tokens";
import { clampSliderPosition, keyboardSliderPosition } from "@/features/then-vs-now/comparison-slider";

export function ComparisonUnavailable({ message }: { message: string }) {
  return (
    <View style={styles.unavailable}>
      <Text style={styles.unavailableEyebrow}>COMPARISON UNAVAILABLE</Text>
      <Text style={styles.unavailableText}>{message}</Text>
    </View>
  );
}

export function ComparisonSliderPlaceholder({
  status,
  historicalImage,
  presentImage,
  historicalAlt,
  historicalLabel,
  presentAlt,
}: {
  status: string;
  historicalImage?: React.ComponentProps<typeof Image>["source"];
  presentImage?: React.ComponentProps<typeof Image>["source"];
  historicalAlt?: string;
  historicalLabel?: string;
  presentAlt?: string;
}) {
  const [position, setPosition] = useState(50);
  const frameWidth = useRef(1);

  function updateFromPageX(pageX: number) {
    setPosition(clampSliderPosition((pageX / frameWidth.current) * 100));
  }

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (event) => updateFromPageX(event.nativeEvent.locationX),
      onPanResponderMove: (event) => updateFromPageX(event.nativeEvent.locationX),
    }),
  ).current;

  return (
    <View
      accessibilityRole="adjustable"
      accessibilityLabel={`Before-and-after comparison divider. ${status}`}
      accessibilityValue={{ min: 0, max: 100, now: position, text: `${Math.round(position)} percent` }}
      onLayout={(event) => { frameWidth.current = event.nativeEvent.layout.width || 1; }}
      style={styles.frame}
      {...panResponder.panHandlers}
      onKeyDown={(event) => {
        const key = (event.nativeEvent as { key?: string }).key;
        if (key) setPosition((current) => keyboardSliderPosition(current, key));
      }}
    >
      <View style={[styles.beforePanel, { width: `${position}%` }]}>
        {historicalImage ? (
          <Image accessibilityLabel={historicalAlt} resizeMode="cover" source={historicalImage} style={styles.imageFull} />
        ) : null}
        <Text style={[styles.label, styles.labelLeft]}>
          {historicalImage ? historicalLabel ?? "THEN · PROVIDED" : "THEN IMAGE NOT PROVIDED"}
        </Text>
      </View>
      <View style={[styles.afterPanel, { width: `${100 - position}%` }]}>
        {presentImage ? (
          <Image accessibilityLabel={presentAlt} resizeMode="cover" source={presentImage} style={styles.imageAfter} />
        ) : null}
        <Text style={styles.labelRight}>NOW</Text>
      </View>
      <View pointerEvents="none" style={[styles.divider, { left: `${position}%` }]}>
        <View style={styles.handle}>
          <Text style={styles.handleText}>‹  ›</Text>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Comparison image availability"
        style={styles.statusOverlay}
      >
        <Text style={styles.statusText}>{status}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  unavailable: { alignItems: "center", backgroundColor: colors.stone, borderRadius: radii.lg, justifyContent: "center", minHeight: 390, padding: 24 },
  unavailableEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  unavailableText: { color: colors.ink, fontSize: 13, lineHeight: 21, marginTop: 8, maxWidth: 480, textAlign: "center" },
  frame: { backgroundColor: colors.stone, borderRadius: radii.lg, height: 390, overflow: "hidden", position: "relative", width: "100%" },
  beforePanel: { backgroundColor: colors.forestTint, height: "100%", left: 0, overflow: "hidden", position: "absolute", top: 0, width: "100%" },
  afterPanel: { alignItems: "flex-end", backgroundColor: "rgba(213,180,106,0.20)", height: "100%", justifyContent: "flex-end", overflow: "hidden", position: "absolute", right: 0, top: 0, padding: 14 },
  imageFull: { height: "100%", position: "absolute", width: "100%" },
  imageAfter: { height: "100%", position: "absolute", right: 0, top: 0, width: "100%" },
  label: { backgroundColor: colors.forest, borderRadius: radii.pill, color: colors.parchment, fontSize: 10, fontWeight: "800", letterSpacing: 1, paddingHorizontal: 10, paddingVertical: 7 },
  labelLeft: { bottom: 14, left: 14, position: "absolute" },
  labelRight: { backgroundColor: colors.gold, borderRadius: radii.pill, color: colors.ink, fontSize: 10, fontWeight: "800", letterSpacing: 1, paddingHorizontal: 10, paddingVertical: 7 },
  divider: { backgroundColor: colors.white, height: "100%", position: "absolute", top: 0, width: 3 },
  handle: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.gold, borderRadius: 28, borderWidth: 3, height: 56, justifyContent: "center", left: -27, position: "absolute", top: "42%", width: 56 },
  handleText: { color: colors.forest, fontSize: 16, fontWeight: "800" },
  statusOverlay: { left: 18, maxWidth: "70%", position: "absolute", top: 18 },
  statusText: { backgroundColor: colors.white, borderRadius: radii.sm, color: colors.forest, fontSize: 10, fontWeight: "800", paddingHorizontal: 10, paddingVertical: 8 },
});
