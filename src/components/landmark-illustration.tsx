import { StyleSheet, View } from "react-native";
import { AppText as Text } from "@/components/app-text";
import { colors } from "@/theme/tokens";

export function LandmarkIllustration({ compact = false }: { compact?: boolean }) {
  return (
    <View
      accessible
      accessibilityLabel="Abstract geometric illustration inspired by heritage architecture, not a photograph of the monument"
      style={[styles.frame, compact && styles.compactFrame]}
    >
      <View style={styles.sun} />
      <View style={[styles.arch, compact && styles.compactArch]}>
        <View style={styles.archInner}>
          <View style={styles.archCore}>
            <View style={styles.lintel} />
            <View style={styles.opening}>
              <View style={styles.openingLine} />
              <View style={styles.openingLineShort} />
              <View style={styles.openingLine} />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.horizon} />
      <View style={styles.caption}>
        <Text style={styles.captionText}>A STUDY IN FORM</Text>
        {!compact && (
          <Text style={styles.captionSubtext}>Abstract illustration · not to scale</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: 28,
    height: 420,
    justifyContent: "flex-end",
    overflow: "hidden",
    paddingBottom: 26,
    position: "relative",
    width: "100%",
  },
  compactFrame: {
    borderRadius: 20,
    height: 172,
    paddingBottom: 14,
  },
  sun: {
    backgroundColor: colors.gold,
    borderRadius: 100,
    height: 176,
    opacity: 0.26,
    position: "absolute",
    right: -14,
    top: 24,
    width: 176,
  },
  arch: {
    alignItems: "center",
    backgroundColor: colors.gold,
    borderTopLeftRadius: 180,
    borderTopRightRadius: 180,
    height: 320,
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingTop: 16,
    width: 246,
  },
  compactArch: {
    borderTopLeftRadius: 84,
    borderTopRightRadius: 84,
    height: 132,
    paddingHorizontal: 8,
    paddingTop: 8,
    width: 104,
  },
  archInner: {
    alignItems: "center",
    backgroundColor: colors.terracotta,
    borderTopLeftRadius: 158,
    borderTopRightRadius: 158,
    height: "100%",
    justifyContent: "flex-end",
    paddingHorizontal: 15,
    paddingTop: 15,
    width: "100%",
  },
  archCore: {
    alignItems: "center",
    backgroundColor: colors.parchment,
    borderTopLeftRadius: 130,
    borderTopRightRadius: 130,
    height: "100%",
    justifyContent: "flex-end",
    padding: 18,
    width: "100%",
  },
  lintel: {
    backgroundColor: colors.gold,
    height: 6,
    marginBottom: 12,
    width: "100%",
  },
  opening: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    height: "76%",
    justifyContent: "center",
    paddingHorizontal: 20,
    width: "100%",
  },
  openingLine: {
    backgroundColor: colors.forest,
    height: 2,
    marginVertical: 8,
    opacity: 0.58,
    width: "100%",
  },
  openingLineShort: {
    backgroundColor: colors.terracotta,
    height: 2,
    marginVertical: 8,
    opacity: 0.72,
    width: "66%",
  },
  horizon: {
    backgroundColor: colors.gold,
    bottom: 76,
    height: 1,
    left: 22,
    opacity: 0.52,
    position: "absolute",
    right: 22,
  },
  caption: {
    alignItems: "center",
    marginTop: 15,
  },
  captionText: {
    color: colors.parchment,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2.2,
  },
  captionSubtext: {
    color: colors.parchment,
    fontSize: 11,
    marginTop: 5,
    opacity: 0.76,
  },
});
