import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { HeritageSiteCard } from "@/components/heritage/heritage-site-card";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import {
  heritageSiteTypes,
  heritageSites,
} from "@/features/heritage/sites";
import { qutubMinar } from "@/features/heritage/qutub-minar";
import {
  breakpoints,
  colors,
  radii,
  spacing,
  typography,
  typeScale,
} from "@/theme/tokens";

type SortOrder = "collection" | "alphabetical";

export default function ExploreScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams<{ q?: string | string[] }>();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const queryFromRoute = Array.isArray(q) ? q[0] ?? "" : q ?? "";
  const [search, setSearch] = useState(queryFromRoute);
  const [selectedType, setSelectedType] = useState("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("collection");
  const { isSaved, toggleSaved } = useBookmarks();

  useEffect(() => {
    setSearch(queryFromRoute);
  }, [queryFromRoute]);

  const filteredSites = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const result = heritageSites.filter((site) => {
      const matchesType = selectedType === "All" || site.type === selectedType;
      const searchableText = [
        site.name,
        site.type,
        ...site.aliases,
        ...(site.slug === qutubMinar.slug ? qutubMinar.searchTerms : []),
        "Delhi",
        "India",
      ]
        .join(" ")
        .toLocaleLowerCase();
      return matchesType && (!query || searchableText.includes(query));
    });

    if (sortOrder === "alphabetical") {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, selectedType, sortOrder]);

  const filterChips = ["All", ...heritageSiteTypes].map((type) => {
    const active = selectedType === type;
    const count =
      type === "All"
        ? heritageSites.length
        : heritageSites.filter((site) => site.type === type).length;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        key={type}
        onPress={() => setSelectedType(type)}
        style={[styles.filterChip, active && styles.filterChipActive]}
      >
        <Text
          style={[
            styles.filterChipText,
            active && styles.filterChipTextActive,
          ]}
        >
          {type}{" "}
          <Text
            style={
              active ? styles.filterChipTextActive : styles.filterCountInline
            }
          >
            · {count}
          </Text>
        </Text>
      </Pressable>
    );
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.headingRow}>
            <View style={styles.headingCopy}>
              <Text style={styles.eyebrow}>THE DELHI COLLECTION</Text>
              <Text style={styles.title}>Find your next story.</Text>
              <Text style={styles.description}>
                Browse historic places, living landmarks, gardens and museums
                across Delhi.
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countNumber}>{heritageSites.length}</Text>
              <Text style={styles.countLabel}>CURATED PLACES</Text>
            </View>
          </View>

          <View style={styles.searchBox}>
            <Ionicons color={colors.forest} name="search-outline" size={20} />
            <TextInput
              accessibilityLabel="Search Delhi heritage places"
              autoCapitalize="none"
              clearButtonMode="while-editing"
              onChangeText={setSearch}
              onSubmitEditing={() => undefined}
              placeholder="Search a place or type"
              placeholderTextColor={colors.muted}
              returnKeyType="search"
              style={styles.searchInput}
              value={search}
            />
            {search.length > 0 && (
              <Pressable
                accessibilityLabel="Clear search"
                accessibilityRole="button"
                onPress={() => setSearch("")}
                style={styles.clearButton}
              >
                <Ionicons color={colors.muted} name="close-circle" size={19} />
              </Pressable>
            )}
          </View>

          <View style={styles.filterHeading}>
            <Text style={styles.filterLabel}>EXPLORE BY TYPE</Text>
            <Text style={styles.filterCount}>
              {filteredSites.length} {filteredSites.length === 1 ? "place" : "places"}
            </Text>
          </View>
          {isWide ? (
            <View style={styles.filterWrap}>{filterChips}</View>
          ) : (
            <ScrollView
              horizontal
              contentContainerStyle={styles.filters}
              showsHorizontalScrollIndicator={false}
            >
              {filterChips}
            </ScrollView>
          )}

          <View style={styles.resultsHeading}>
            <Text style={styles.resultsTitle}>
              {selectedType === "All" ? "All places" : selectedType}
            </Text>
            <Pressable
              accessibilityLabel={
                sortOrder === "collection"
                  ? "Sort places alphabetically"
                  : "Show places in collection order"
              }
              accessibilityRole="button"
              onPress={() =>
                setSortOrder((current) =>
                  current === "collection" ? "alphabetical" : "collection",
                )
              }
              style={styles.sortButton}
            >
              <Ionicons color={colors.forest} name="swap-vertical-outline" size={16} />
              <Text style={styles.sortButtonText}>
                {sortOrder === "collection" ? "Collection order" : "A–Z"}
              </Text>
            </Pressable>
          </View>

          {filteredSites.length > 0 ? (
            <View style={styles.grid}>
              {filteredSites.map((site) => (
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
              <Ionicons color={colors.forest} name="search-outline" size={25} />
              <Text style={styles.emptyTitle}>No places match that search.</Text>
              <Text style={styles.emptyText}>
                Try another name or site type, or clear the current filters.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setSearch("");
                  setSelectedType("All");
                }}
                style={styles.resetButton}
              >
                <Text style={styles.resetButtonText}>Show all places</Text>
              </Pressable>
            </View>
          )}

          <View style={styles.editorialNote}>
            <Ionicons color={colors.forest} name="information-circle-outline" size={18} />
            <Text style={styles.editorialText}>
              This is a curated discovery list, not an official register of every
              heritage property in Delhi. Historical profiles are being
              researched; visitor details are not shown until verified.
            </Text>
          </View>
          <Text style={styles.licenseNote}>
            Image-source links open Wikimedia Commons searches. Check the
            individual file page and licence before reusing a photograph.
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
    maxWidth: 1120,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    width: "100%",
  },
  headingRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  headingCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.7,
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
    maxWidth: 540,
  },
  countBadge: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.lg,
    justifyContent: "center",
    minHeight: 78,
    minWidth: 102,
    paddingHorizontal: 13,
  },
  countNumber: {
    color: colors.gold,
    fontFamily: typography.display,
    fontSize: 28,
    fontWeight: "700",
  },
  countLabel: {
    color: colors.parchment,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 2,
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    minHeight: 54,
    paddingHorizontal: 15,
  },
  searchInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    minHeight: 50,
    paddingVertical: 10,
  },
  clearButton: {
    alignItems: "center",
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  filterHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
  },
  filterLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  filterCount: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
  },
  filters: {
    gap: 8,
    paddingBottom: 8,
    paddingTop: 10,
  },
  filterWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingTop: 10,
  },
  filterChip: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: 13,
  },
  filterChipActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  filterChipText: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: "600",
  },
  filterChipTextActive: {
    color: colors.parchment,
  },
  filterCountInline: {
    color: colors.muted,
    fontSize: 10,
  },
  resultsHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 13,
    marginTop: 13,
  },
  resultsTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 21,
    fontWeight: "700",
  },
  sortButton: {
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 8,
  },
  sortButtonText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.xl,
    marginTop: 8,
    padding: 28,
  },
  emptyTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 21,
    fontWeight: "700",
    marginTop: 10,
    textAlign: "center",
  },
  emptyText: {
    color: colors.ink,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
    textAlign: "center",
  },
  resetButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    justifyContent: "center",
    marginTop: 18,
    minHeight: 44,
    paddingHorizontal: 17,
  },
  resetButtonText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
  editorialNote: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
    padding: 15,
  },
  editorialText: {
    color: colors.ink,
    flex: 1,
    fontSize: 11,
    lineHeight: 18,
  },
  licenseNote: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 10,
  },
});
