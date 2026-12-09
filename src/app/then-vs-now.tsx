import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { comparisonRecords, getComparisonStatusLabel, type ComparisonRecord } from "@/features/then-vs-now/data";
import { getThenImage } from "@/features/then-vs-now/historical-images";
import { getHeritageProfileImage } from "@/features/heritage/profile-images";
import { breakpoints, colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

const categories = ["All destinations","Medieval, Mughal and Historic","Colonial and National","Religious and Cultural","Museums"] as const;

export default function ThenVsNowScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All destinations");

  const filtered = useMemo(() => comparisonRecords.filter((item) => {
    const matchesQuery = !query.trim() || `${item.name} ${item.category} ${item.summary}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesQuery && (category === "All destinations" || item.category === category);
  }), [query, category]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top","left","right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Text style={styles.eyebrow}>THEN VS NOW — DELHI THROUGH TIME</Text>
          <Text style={styles.title}>See the past. Experience the present.</Text>
          <Text style={styles.description}>Discover the transformation of Delhi's heritage through sourced historical context and clearly identified archival research.</Text>

          <View style={styles.searchBox}>
            <Ionicons color={colors.forest} name="search-outline" size={19} />
            <TextInput accessibilityLabel="Search Then vs Now destinations" onChangeText={setQuery} placeholder="Search a heritage destination" placeholderTextColor={colors.muted} style={styles.searchInput} value={query} />
            {query.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Clear Then vs Now search" onPress={() => setQuery("")} style={styles.clearButton}><Ionicons color={colors.muted} name="close-circle" size={18} /></Pressable>}
          </View>

          <ScrollView horizontal={!isWide} contentContainerStyle={styles.filterRow} showsHorizontalScrollIndicator={false}>
            {categories.map((item) => (
              <Pressable accessibilityRole="button" accessibilityState={{ selected: category === item }} key={item} onPress={() => setCategory(item)} style={[styles.filterChip, category === item && styles.filterChipActive]}>
                <Text style={[styles.filterChipText, category === item && styles.filterChipTextActive]}>{item}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.resultHeader}>
            <Text style={styles.resultCount}>{filtered.length} of 40 destinations</Text>
            {(query.length > 0 || category !== "All destinations") && <Pressable accessibilityRole="button" onPress={() => {setQuery("");setCategory("All destinations");}} style={styles.resetButton}><Text style={styles.resetText}>Reset filters</Text></Pressable>}
          </View>

          {filtered.length > 0 ? (
            <View style={styles.grid}>
              {filtered.map((record) => (
                <ComparisonCard
                  key={record.slug}
                  record={record}
                  isWide={isWide}
                  onPress={() => router.push({ pathname: "/then-vs-now/[slug]", params: { slug: record.slug } })}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons color={colors.terracotta} name="search-outline" size={28} />
              <Text style={styles.emptyTitle}>No comparisons match</Text>
              <Text style={styles.emptyText}>Try another name or category.</Text>
            </View>
          )}
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function ComparisonCard({ record, isWide, onPress }: { record: ComparisonRecord; isWide: boolean; onPress: () => void }) {
  const thenImage = getThenImage(record.slug);
  const profileImage = getHeritageProfileImage(record.slug);
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.card, isWide && styles.cardWide]}>
      <View style={styles.cardVisual}>
        <View style={styles.thenBlock}>
          {thenImage ? <Image accessibilityLabel={thenImage.alt} resizeMode="cover" source={thenImage.source} style={styles.cardImage} /> : null}
          <Text style={[styles.blockLabel, thenImage && styles.thenCardLabel]}>{thenImage?.label ?? "THEN IMAGE NOT PROVIDED"}</Text>
        </View>
        {profileImage ? (
          <View style={styles.nowBlock}>
            <Image accessibilityLabel={profileImage.alt} resizeMode="cover" source={profileImage.source} style={styles.cardImage} />
            <Text style={[styles.blockLabel, styles.cardLabelOverlay]}>NOW</Text>
          </View>
        ) : (
          <View style={styles.nowBlock}><Text style={styles.blockLabel}>NOW UNAVAILABLE</Text></View>
        )}
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardCategory}>{record.category.toUpperCase()}</Text>
        <Text style={styles.cardTitle}>{record.name}</Text>
        <Text numberOfLines={3} style={styles.cardSummary}>{record.summary}</Text>
        <Text style={styles.statusText}>{getComparisonStatusLabel(record.status)}</Text>
        <View style={styles.cardAction}>
          <Text style={styles.cardActionText}>Open comparison</Text>
          <Ionicons color={colors.forest} name="arrow-forward" size={15} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.parchment, flex: 1 },
  scrollContent: { paddingBottom: spacing.xxl },
  content: { alignSelf: "center", maxWidth: 1180, paddingHorizontal: spacing.md, paddingTop: spacing.xl, width: "100%" },
  eyebrow: { color: colors.terracotta, fontSize: 10, fontWeight: "800", letterSpacing: 1.6 },
  title: { color: colors.forest, fontFamily: typography.display, fontSize: typeScale.title, fontWeight: "700", marginTop: 7 },
  description: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 8, maxWidth: 720 },
  searchBox: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.md, borderWidth: 1, flexDirection: "row", gap: 9, marginTop: 20, minHeight: 50, paddingHorizontal: 13 },
  searchInput: { color: colors.ink, flex: 1, fontSize: 14, minHeight: 48 },
  clearButton: { alignItems: "center", height: 40, justifyContent: "center", width: 40 },
  filterRow: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 7, paddingBottom: 4, paddingTop: 12 },
  filterChip: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.pill, borderWidth: 1, justifyContent: "center", minHeight: 36, paddingHorizontal: 12 },
  filterChipActive: { backgroundColor: colors.forest, borderColor: colors.forest },
  filterChipText: { color: colors.ink, fontSize: 10, fontWeight: "700" },
  filterChipTextActive: { color: colors.parchment },
  resultHeader: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginBottom: 12, marginTop: 14 },
  resultCount: { color: colors.forest, fontSize: 12, fontWeight: "800" },
  resetButton: { minHeight: 40, justifyContent: "center", paddingHorizontal: 8 },
  resetText: { color: colors.terracotta, fontSize: 11, fontWeight: "700" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, flexGrow: 1, overflow: "hidden", width: "100%" },
  cardWide: { maxWidth: "49%", width: "49%" },
  cardVisual: { flexDirection: "row", height: 170 },
  thenBlock: { alignItems: "flex-start", backgroundColor: colors.forest, flex: 1, justifyContent: "flex-end", padding: 10 },
  nowBlock: { alignItems: "flex-end", backgroundColor: colors.gold, flex: 1, justifyContent: "flex-end", padding: 10 },
  cardImage: { height: "100%", position: "absolute", width: "100%" },
  cardLabelOverlay: { position: "absolute", bottom: 10, right: 10 },
  thenCardLabel: { position: "absolute", bottom: 10, left: 10 },
  blockLabel: { backgroundColor: "rgba(247,243,233,0.92)", borderRadius: radii.pill, color: colors.ink, fontSize: 9, fontWeight: "800", letterSpacing: 1, paddingHorizontal: 8, paddingVertical: 5 },
  cardBody: { padding: 15 },
  cardCategory: { color: colors.terracotta, fontSize: 8, fontWeight: "800", letterSpacing: 1.1 },
  cardTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 19, fontWeight: "700", marginTop: 5 },
  cardSummary: { color: colors.ink, fontSize: 11, lineHeight: 17, marginTop: 7, minHeight: 51 },
  statusText: { color: colors.muted, fontSize: 9, fontWeight: "700", marginTop: 8 },
  cardAction: { alignItems: "center", flexDirection: "row", gap: 6, marginTop: 12, minHeight: 36 },
  cardActionText: { color: colors.forest, fontSize: 11, fontWeight: "800" },
  emptyCard: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, padding: 28 },
  emptyTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 19, fontWeight: "700", marginTop: 8 },
  emptyText: { color: colors.muted, fontSize: 12, marginTop: 5 },
});
