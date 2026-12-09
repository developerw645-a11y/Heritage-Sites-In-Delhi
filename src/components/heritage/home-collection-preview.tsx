import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText as Text } from "@/components/app-text";
import { HeritageSiteCard } from "@/components/heritage/heritage-site-card";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import { heritageSites } from "@/features/heritage/sites";
import { colors, radii, spacing, typography } from "@/theme/tokens";

export function HomeCollectionPreview() {
  const router = useRouter();
  const { isSaved, toggleSaved } = useBookmarks();
  const moreSites = heritageSites.slice(1, 5);

  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>MORE STORIES AWAIT</Text>
          <Text style={styles.title}>A city of many layers.</Text>
          <Text style={styles.description}>
            From forts and stepwells to museums and living places of worship,
            explore the places that make Delhi.
          </Text>
        </View>
        <View style={styles.countMark}>
          <Text style={styles.countNumber}>{heritageSites.length}</Text>
          <Text style={styles.countLabel}>CURATED PLACES</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {moreSites.map((site) => (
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

      <View style={styles.note}>
        <Ionicons color={colors.forest} name="information-circle-outline" size={17} />
        <Text style={styles.noteText}>
          A curated discovery collection, not an official register. Historical
          profiles and visitor information are published only as sources are
          verified.
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push("/explore")}
        style={styles.browseButton}
      >
        <Text style={styles.browseButtonText}>Explore all {heritageSites.length} places</Text>
        <Ionicons color={colors.parchment} name="arrow-forward" size={16} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderTopColor: colors.stone,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: spacing.xl,
    paddingTop: spacing.xl,
  },
  heading: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "space-between",
    marginBottom: 17,
  },
  headingCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 29,
    fontWeight: "700",
    marginTop: 6,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
    maxWidth: 560,
  },
  countMark: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    justifyContent: "center",
    minHeight: 63,
    minWidth: 84,
    paddingHorizontal: 10,
  },
  countNumber: {
    color: colors.gold,
    fontFamily: typography.display,
    fontSize: 23,
    fontWeight: "700",
  },
  countLabel: {
    color: colors.parchment,
    fontSize: 7,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginTop: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  note: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.md,
    flexDirection: "row",
    gap: 9,
    marginTop: 5,
    padding: 13,
  },
  noteText: {
    color: colors.ink,
    flex: 1,
    fontSize: 10,
    lineHeight: 16,
  },
  browseButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 9,
    justifyContent: "center",
    marginTop: 17,
    minHeight: 47,
    paddingHorizontal: 18,
  },
  browseButtonText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
});
