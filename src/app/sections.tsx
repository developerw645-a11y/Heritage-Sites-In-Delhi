import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter, type Href } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { appSections } from "@/features/navigation/sections";
import { breakpoints, colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

export default function SectionsScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;

  function openSection(slug: string) {
    if (slug === "home") {
      router.push("/");
    } else if (slug === "explore") {
      router.push("/explore");
    } else if (slug === "map") {
      router.push("/map");
    } else if (slug === "timeline") {
      router.push("/timeline");
    } else if (slug === "then-vs-now") {
      router.push("/then-vs-now");
    } else if (slug === "ai-guide") {
      router.push("/ai-guide" as Href);
    } else if (slug === "games") {
      router.push("/games");
    } else {
      router.push({ pathname: "/section/[slug]", params: { slug } });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>APPLICATION GUIDE</Text>
          <Text style={styles.title}>Every path, clearly marked.</Text>
          <Text style={styles.description}>
            Open any section to see what works today and what still needs to be
            built. Planned features are labeled honestly.
          </Text>

          <View style={styles.grid}>
            {appSections.map((section) => (
              <Pressable
                accessibilityRole="button"
                key={section.slug}
                onPress={() => openSection(section.slug)}
                style={[styles.card, isWide && styles.cardWide]}
              >
                <View
                  style={[
                    styles.iconWrap,
                    section.status === "planned" && styles.iconWrapPlanned,
                  ]}
                >
                  <Ionicons
                    color={section.status === "available" ? colors.gold : colors.forest}
                    name={section.icon}
                    size={21}
                  />
                </View>
                <View style={styles.cardCopy}>
                  <View style={styles.cardHeading}>
                    <Text style={styles.cardTitle}>{section.title}</Text>
                    <View
                      style={[
                        styles.status,
                        section.status === "available"
                          ? styles.statusAvailable
                          : styles.statusPlanned,
                      ]}
                    >
                      {section.status === "available" && (
                        <Ionicons
                          color={colors.forest}
                          name="checkmark-circle"
                          size={12}
                        />
                      )}
                      <Text
                        style={[
                          styles.statusText,
                          section.status === "available"
                            ? styles.statusAvailableText
                            : styles.statusPlannedText,
                        ]}
                      >
                        {section.status === "available" ? "DONE" : "IN DEVELOPMENT"}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.cardDescription}>{section.description}</Text>
                </View>
                <Ionicons color={colors.muted} name="arrow-forward" size={16} />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.parchment,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  content: {
    alignSelf: "center",
    maxWidth: 1120,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    width: "100%",
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.6,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.title,
    fontWeight: "700",
    marginTop: 7,
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
    maxWidth: 620,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginTop: 26,
  },
  card: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexBasis: "100%",
    flexDirection: "row",
    flexGrow: 1,
    gap: 13,
    minHeight: 106,
    padding: 16,
  },
  cardWide: {
    flexBasis: "47%",
    maxWidth: "49%",
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  iconWrapPlanned: {
    backgroundColor: colors.forestTint,
  },
  cardCopy: {
    flex: 1,
  },
  cardHeading: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  cardTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 17,
    fontWeight: "700",
  },
  status: {
    alignItems: "center",
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  statusAvailable: {
    backgroundColor: colors.forestTint,
  },
  statusPlanned: {
    backgroundColor: colors.stone,
  },
  statusText: {
    fontSize: 7,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  statusAvailableText: {
    color: colors.forest,
  },
  statusPlannedText: {
    color: colors.muted,
  },
  cardDescription: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 6,
  },
});
