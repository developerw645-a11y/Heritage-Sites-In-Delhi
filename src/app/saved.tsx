import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { HeritageSiteCard } from "@/components/heritage/heritage-site-card";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import { heritageSiteBySlug } from "@/features/heritage/sites";
import { colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

export default function SavedScreen() {
  const router = useRouter();
  const { isSaved, toggleSaved, savedSlugs } = useBookmarks();
  const savedSites = savedSlugs.flatMap((slug) => {
    const site = heritageSiteBySlug.get(slug);
    return site ? [site] : [];
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>YOUR COLLECTION</Text>
          <Text style={styles.title}>Saved places</Text>
          <Text style={styles.description}>
            Keep the landmarks you want to return to close at hand.
          </Text>

          {savedSites.length > 0 ? (
            <View style={styles.grid}>
              {savedSites.map((site) => (
                <HeritageSiteCard
                  key={site.slug}
                  onOpen={() =>
                    router.push({
                      pathname: "/heritage/[slug]",
                      params: { slug: site.slug },
                    })
                  }
                  onToggleSaved={() => toggleSaved(site.slug)}
                  saved={isSaved(site.slug)}
                  site={site}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyMark}>◇</Text>
              <Text style={styles.emptyTitle}>Your collection starts here</Text>
              <Text style={styles.emptyText}>
                Save a place from its profile and it will appear here for this
                session.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/explore")}
                style={styles.exploreButton}
              >
                <Text style={styles.exploreButtonText}>Explore all places</Text>
              </Pressable>
            </View>
          )}
          <Text style={styles.disclaimer}>
            Saved places stay in this app session only. They are not synced or
            stored between sessions.
          </Text>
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
    maxWidth: 920,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    width: "100%",
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.title,
    fontWeight: "700",
    marginTop: 8,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
    maxWidth: 540,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginTop: 24,
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.xl,
    marginTop: 28,
    paddingHorizontal: 24,
    paddingVertical: 38,
  },
  emptyMark: {
    color: colors.forest,
    fontSize: 30,
  },
  emptyTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 23,
    fontWeight: "700",
    marginTop: 10,
    textAlign: "center",
  },
  emptyText: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
    maxWidth: 360,
    textAlign: "center",
  },
  exploreButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    justifyContent: "center",
    marginTop: 20,
    minHeight: 48,
    paddingHorizontal: 20,
  },
  exploreButtonText: {
    color: colors.parchment,
    fontSize: 13,
    fontWeight: "700",
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 18,
  },
});
