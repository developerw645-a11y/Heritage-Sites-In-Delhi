import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { appSectionBySlug } from "@/features/navigation/sections";
import { colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

export default function SectionStatusScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string | string[] }>();
  const sectionSlug = Array.isArray(slug) ? slug[0] : slug;
  const section = sectionSlug ? appSectionBySlug.get(sectionSlug) : undefined;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push("/sections")}
            style={styles.backLink}
          >
            <Ionicons color={colors.forest} name="arrow-back" size={16} />
            <Text style={styles.backText}>All sections</Text>
          </Pressable>

          {section ? (
            <View style={styles.panel}>
              <View
                style={[
                  styles.iconWrap,
                  section.status === "planned" && styles.iconWrapPlanned,
                ]}
              >
                <Ionicons
                  color={section.status === "available" ? colors.gold : colors.forest}
                  name={section.icon}
                  size={28}
                />
              </View>
              <Text style={styles.eyebrow}>
                {section.status === "available" ? "AVAILABLE NOW" : "IN DEVELOPMENT"}
              </Text>
              <Text style={styles.title}>{section.title}</Text>
              <Text style={styles.description}>{section.description}</Text>

              <View style={styles.statusCard}>
                <Ionicons
                  color={colors.forest}
                  name="information-circle-outline"
                  size={20}
                />
                <View style={styles.statusCopy}>
                  <Text style={styles.statusTitle}>
                    {section.status === "available"
                      ? "This section is ready"
                      : "This feature is not implemented yet"}
                  </Text>
                  <Text style={styles.statusText}>{section.setup}</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push("/explore")}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>Browse verified places</Text>
                  <Ionicons color={colors.parchment} name="arrow-forward" size={15} />
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push("/sections")}
                  style={styles.secondaryButton}
                >
                  <Text style={styles.secondaryButtonText}>View all sections</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.panel}>
              <Text style={styles.eyebrow}>SECTION NOT FOUND</Text>
              <Text style={styles.title}>That section is not in the app.</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/sections")}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>Open section guide</Text>
                <Ionicons color={colors.parchment} name="arrow-forward" size={15} />
              </Pressable>
            </View>
          )}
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
    maxWidth: 960,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    width: "100%",
  },
  backLink: {
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    gap: 7,
    minHeight: 44,
    paddingRight: 12,
  },
  backText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
  },
  panel: {
    alignItems: "flex-start",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.lg,
    height: 58,
    justifyContent: "center",
    marginBottom: 20,
    width: 58,
  },
  iconWrapPlanned: {
    backgroundColor: colors.forestTint,
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "800",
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
    color: colors.ink,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
    maxWidth: 620,
  },
  statusCard: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    padding: 17,
    width: "100%",
  },
  statusCopy: {
    flex: 1,
  },
  statusTitle: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  statusText: {
    color: colors.ink,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
  actions: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 20,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 17,
  },
  primaryButtonText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: 17,
  },
  secondaryButtonText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
  },
});
