import Ionicons from "@expo/vector-icons/Ionicons";
import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { HomeCollectionPreview } from "@/components/heritage/home-collection-preview";
import { HeritagePhoto } from "@/components/heritage-photo";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import { qutubMinar } from "@/features/heritage/qutub-minar";
import { heritageSites } from "@/features/heritage/sites";
import {
  breakpoints,
  colors,
  radii,
  spacing,
  typography,
  typeScale,
} from "@/theme/tokens";

const qutubMinarImage = require("../../assets/images/qutub-minar-wide.jpg");

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.homeLayout;
  const [search, setSearch] = useState("");
  const { isSaved, toggleSaved } = useBookmarks();
  const matchingSites = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    if (!query) return heritageSites;
    return heritageSites.filter((site) =>
      [
        site.name,
        site.type,
        ...site.aliases,
        ...(site.slug === qutubMinar.slug
          ? [qutubMinar.formalName, ...qutubMinar.searchTerms]
          : []),
        "Delhi India",
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query),
    );
  }, [search]);
  const qutubMatches = matchingSites.some((site) => site.slug === qutubMinar.slug);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={[styles.hero, isWide && styles.heroWide]}>
            <View style={[styles.heroCopy, isWide && styles.heroCopyWide]}>
              <View style={styles.kicker}>
                <View style={styles.kickerLine} />
                <Text style={styles.eyebrow}>A MORE THOUGHTFUL WAY TO EXPLORE DELHI</Text>
              </View>
              <Text style={styles.heroTitle}>
                Stories carved{"\n"}into <Text style={styles.titleAccent}>stone.</Text>
              </Text>
              <Text style={styles.tagline}>
                Discover the stories behind the stones.
              </Text>
              <Text style={styles.heroDescription}>
                Meet the monuments that have watched over this city for
                centuries—one well-researched story at a time.
              </Text>
              <View style={styles.searchBox}>
                <Ionicons color={colors.forest} name="search-outline" size={20} />
                <TextInput
                  accessibilityLabel="Search Delhi heritage places"
                  autoCapitalize="none"
                  clearButtonMode="while-editing"
                  onChangeText={setSearch}
                  onSubmitEditing={() => {
                    if (matchingSites.length === 1 && matchingSites[0]) {
                      router.push({
                        pathname: "/heritage/[slug]",
                        params: { slug: matchingSites[0].slug },
                      });
                    } else if (search.trim()) {
                      router.push({
                        pathname: "/explore",
                        params: { q: search.trim() },
                      });
                    }
                  }}
                  placeholder="Try “Red Fort”, “Jama Masjid” or “sandstone”"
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
                    style={styles.clearSearch}
                  >
                    <Ionicons color={colors.muted} name="close-circle" size={19} />
                  </Pressable>
                )}
              </View>
              <Text style={styles.searchHint}>
                Search all {heritageSites.length} places by name, type, or
                researched details.
              </Text>
              {search.trim().length > 0 && (
                <View style={styles.suggestions}>
                  <Text style={styles.suggestionCaption}>
                    {matchingSites.length === 0
                      ? "NO MATCHES"
                      : `${matchingSites.length} ${matchingSites.length === 1 ? "PLACE" : "PLACES"} FOUND`}
                  </Text>
                  {matchingSites.slice(0, 4).map((site) => (
                    <Pressable
                      accessibilityRole="button"
                      key={site.slug}
                      onPress={() =>
                        router.push({
                          pathname: "/heritage/[slug]",
                          params: { slug: site.slug },
                        })
                      }
                      style={styles.suggestion}
                    >
                      <View style={styles.suggestionIcon}>
                        <Ionicons
                          color={colors.forest}
                          name="business-outline"
                          size={15}
                        />
                      </View>
                      <View style={styles.suggestionCopy}>
                        <Text style={styles.suggestionTitle}>{site.name}</Text>
                        <Text style={styles.suggestionType}>{site.type}</Text>
                      </View>
                      <Ionicons
                        color={colors.muted}
                        name="arrow-forward"
                        size={14}
                      />
                    </Pressable>
                  ))}
                  {matchingSites.length > 4 && (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() =>
                        router.push({
                          pathname: "/explore",
                          params: { q: search.trim() },
                        })
                      }
                      style={styles.moreSuggestions}
                    >
                      <Text style={styles.moreSuggestionsText}>
                        Browse all {matchingSites.length} matches
                      </Text>
                      <Ionicons color={colors.forest} name="arrow-forward" size={14} />
                    </Pressable>
                  )}
                  {matchingSites.length === 0 && (
                    <Text style={styles.noSuggestionText}>
                      Try a place name or site type, such as “fort” or “museum”.
                    </Text>
                  )}
                </View>
              )}
              <View style={styles.heroActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push("/heritage/qutub-minar")}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>Discover Qutb Minar</Text>
                  <Ionicons color={colors.parchment} name="arrow-forward" size={17} />
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSaved(qutubMinar.slug) }}
                  onPress={() => toggleSaved(qutubMinar.slug)}
                  style={styles.saveButton}
                >
                  <Ionicons
                    color={colors.forest}
                    name={isSaved(qutubMinar.slug) ? "bookmark" : "bookmark-outline"}
                    size={17}
                  />
                  <Text style={styles.saveButtonText}>
                    {isSaved(qutubMinar.slug) ? "Saved" : "Save place"}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={[styles.heroVisual, isWide && styles.heroVisualWide]}>
              <HeritagePhoto
                image={qutubMinarImage}
                imageLabel={qutubMinar.featurePhoto.imageAlt}
                style={styles.heroPhoto}
              >
                <View style={styles.photoTopRow}>
                  <View style={styles.featuredPill}>
                    <Ionicons color={colors.forest} name="sparkles" size={13} />
                    <Text style={styles.featuredPillText}>THE FIRST STORY</Text>
                  </View>
                  <View style={styles.photoNumber}>
                    <Text style={styles.photoNumberText}>WIKIMEDIA · CC BY-SA</Text>
                  </View>
                </View>
                <View style={styles.photoCaption}>
                  <Text style={styles.photoEyebrow}>SOUTH DELHI · EARLY 13TH CENTURY</Text>
                  <Text style={styles.photoTitle}>Qutb Minar</Text>
                  <View style={styles.photoFooter}>
                    <Text style={styles.photoNote}>One landmark. Centuries of stories.</Text>
                    <Pressable
                      accessibilityLabel="Open the Qutb Minar profile"
                      accessibilityRole="button"
                      onPress={() => router.push("/heritage/qutub-minar")}
                      style={styles.photoArrow}
                    >
                      <Ionicons color={colors.forest} name="arrow-forward" size={19} />
                    </Pressable>
                  </View>
                </View>
              </HeritagePhoto>
              <Pressable
                accessibilityLabel={`Photo by ${qutubMinar.featurePhoto.imageCredit}, licensed ${qutubMinar.featurePhoto.imageLicense}`}
                accessibilityRole="link"
                onPress={() =>
                  void Linking.openURL(qutubMinar.featurePhoto.imageSourceUrl)
                }
                style={styles.photoCredit}
              >
                <Ionicons color={colors.muted} name="image-outline" size={13} />
                <Text style={styles.photoCreditText}>
                  Photo: {qutubMinar.featurePhoto.imageCredit} ·{" "}
                  {qutubMinar.featurePhoto.imageLicense}
                </Text>
                <Ionicons color={colors.muted} name="open-outline" size={12} />
              </Pressable>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>A PLACE TO BEGIN</Text>
              <Text style={styles.sectionTitle}>Get to know the landmark</Text>
            </View>
            <Text style={styles.collectionCount}>
              {heritageSites.length} CURATED PLACES
            </Text>
          </View>

          {search.trim().length === 0 || qutubMatches ? (
            <View style={[styles.featureCard, isWide && styles.featureCardWide]}>
              <View style={styles.cardIntro}>
                <View style={styles.unescoMark}>
                  <Ionicons color={colors.gold} name="globe-outline" size={20} />
                </View>
                <View style={styles.cardIntroCopy}>
                  <Text style={styles.cardEyebrow}>UNESCO WORLD HERITAGE PROPERTY</Text>
                  <Text style={styles.cardFormalName}>{qutubMinar.formalName}</Text>
                </View>
              </View>
              <View style={styles.factRow}>
                <Fact icon="time-outline" label="PERIOD" value="Early 13th c." />
                <Fact icon="resize-outline" label="HEIGHT" value="72.5 metres" />
                <Fact icon="layers-outline" label="MATERIAL" value="Red sandstone" />
              </View>
              <View style={styles.cardFooter}>
                <Text style={styles.cardFootnote}>
                  Historical details sourced from UNESCO.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push("/heritage/qutub-minar")}
                  style={styles.textLink}
                >
                  <Text style={styles.textLinkLabel}>Read the story</Text>
                  <Ionicons color={colors.forest} name="arrow-forward" size={15} />
                </Pressable>
              </View>
            </View>
          ) : matchingSites.length === 0 ? (
            <View style={styles.emptySearch}>
              <Ionicons color={colors.forest} name="search-outline" size={24} />
              <Text style={styles.emptySearchTitle}>
                No places match that search
              </Text>
              <Text style={styles.emptySearchText}>
                Try another place name or category. Search across the whole
                collection from the Explore page.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setSearch("")}
                style={styles.resetButton}
              >
                <Text style={styles.resetButtonText}>Clear search</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.searchSelection}>
              <Text style={styles.searchSelectionTitle}>
                {matchingSites.length} {matchingSites.length === 1 ? "place" : "places"} match
                your search
              </Text>
              <Text style={styles.searchSelectionText}>
                Choose a place from the suggestions above, or open the full
                filtered collection.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  router.push({
                    pathname: "/explore",
                    params: { q: search.trim() },
                  })
                }
                style={styles.searchSelectionButton}
              >
                <Text style={styles.searchSelectionButtonText}>
                  View matching places
                </Text>
                <Ionicons color={colors.parchment} name="arrow-forward" size={15} />
              </Pressable>
            </View>
          )}

          <View style={styles.researchNote}>
            <View style={styles.researchIcon}>
              <Ionicons color={colors.forest} name="book-outline" size={19} />
            </View>
            <View style={styles.researchCopy}>
              <Text style={styles.researchTitle}>History, with its sources.</Text>
              <Text style={styles.researchDescription}>
                The first profile draws on UNESCO&apos;s published description.
                Current opening hours and ticket details are intentionally left
                out until they can be independently verified.
              </Text>
            </View>
            <Ionicons
              color={colors.terracotta}
              name="checkmark-circle-outline"
              size={20}
            />
          </View>
          <HomeCollectionPreview />
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.fact}>
      <Ionicons color={colors.terracotta} name={icon} size={17} />
      <Text style={styles.factLabel}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.parchment,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  content: {
    alignSelf: "center",
    maxWidth: 1180,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  hero: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.lg,
  },
  heroWide: {
    alignItems: "center",
    flexDirection: "row",
    gap: 48,
    minHeight: 574,
    paddingBottom: 52,
    paddingTop: spacing.lg,
  },
  heroCopy: {
    alignSelf: "stretch",
  },
  heroCopyWide: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 28,
  },
  kicker: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  kickerLine: {
    backgroundColor: colors.gold,
    height: 1,
    width: 25,
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.7,
  },
  heroTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.display,
    fontWeight: "700",
    letterSpacing: -1.6,
    lineHeight: 55,
    marginTop: 18,
  },
  titleAccent: {
    color: colors.terracotta,
    fontStyle: "italic",
  },
  tagline: {
    color: colors.forest,
    fontFamily: typography.displayItalic,
    fontSize: 19,
    fontStyle: "italic",
    marginTop: 14,
  },
  heroDescription: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 12,
    maxWidth: 430,
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginTop: 22,
    maxWidth: 500,
    minHeight: 54,
    paddingHorizontal: 15,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
  },
  searchInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    minHeight: 50,
    paddingVertical: 10,
  },
  clearSearch: {
    alignItems: "center",
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  searchHint: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
  },
  suggestions: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    marginTop: 9,
    maxWidth: 500,
    overflow: "hidden",
    paddingHorizontal: 11,
  },
  suggestionCaption: {
    color: colors.terracotta,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
    paddingHorizontal: 5,
    paddingTop: 10,
  },
  suggestion: {
    alignItems: "center",
    borderBottomColor: colors.stone,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: 10,
    minHeight: 53,
    paddingHorizontal: 5,
  },
  suggestionIcon: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.sm,
    height: 32,
    justifyContent: "center",
    width: 32,
  },
  suggestionCopy: {
    flex: 1,
  },
  suggestionTitle: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
  },
  suggestionType: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 2,
  },
  moreSuggestions: {
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
    minHeight: 42,
    paddingHorizontal: 5,
  },
  moreSuggestionsText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
  },
  noSuggestionText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    paddingHorizontal: 5,
    paddingVertical: 12,
  },
  heroActions: {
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
    gap: 12,
    justifyContent: "center",
    minHeight: 49,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: colors.parchment,
    fontSize: 13,
    fontWeight: "700",
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderColor: "#D5DED7",
    borderRadius: radii.pill,
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 49,
    paddingHorizontal: 17,
  },
  saveButtonText: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "600",
  },
  heroVisual: {
    alignSelf: "stretch",
    maxWidth: 550,
    width: "100%",
  },
  heroVisualWide: {
    flex: 1,
    maxWidth: 550,
  },
  heroPhoto: {
    height: 450,
    justifyContent: "space-between",
    padding: 18,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.16,
    shadowRadius: 30,
  },
  photoTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  featuredPill: {
    alignItems: "center",
    backgroundColor: colors.parchment,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 7,
    minHeight: 36,
    paddingHorizontal: 12,
  },
  featuredPillText: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  photoNumber: {
    alignItems: "center",
    backgroundColor: "rgba(247,243,233,0.94)",
    borderRadius: radii.pill,
    justifyContent: "center",
    minHeight: 34,
    paddingHorizontal: 11,
  },
  photoNumberText: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  photoCaption: {
    alignSelf: "stretch",
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  photoEyebrow: {
    color: colors.gold,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.65,
  },
  photoTitle: {
    color: colors.white,
    fontFamily: typography.display,
    fontSize: 39,
    fontWeight: "700",
    letterSpacing: -0.5,
    marginTop: 5,
  },
  photoFooter: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  photoNote: {
    color: colors.white,
    fontSize: 13,
    opacity: 0.92,
  },
  photoArrow: {
    alignItems: "center",
    backgroundColor: colors.gold,
    borderRadius: radii.pill,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  photoCredit: {
    alignItems: "center",
    alignSelf: "flex-end",
    flexDirection: "row",
    gap: 6,
    justifyContent: "flex-end",
    marginTop: 8,
    minHeight: 30,
    paddingHorizontal: 4,
  },
  photoCreditText: {
    color: colors.muted,
    fontSize: 10,
    textDecorationLine: "underline",
  },
  sectionHeading: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 17,
    marginTop: 10,
  },
  sectionEyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.7,
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: typography.display,
    fontSize: typeScale.heading,
    fontWeight: "700",
    marginTop: 6,
  },
  collectionCount: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 4,
  },
  featureCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: 19,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 22,
  },
  featureCardWide: {
    padding: 25,
  },
  cardIntro: {
    alignItems: "center",
    flexDirection: "row",
    gap: 14,
  },
  unescoMark: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  cardIntroCopy: {
    flex: 1,
  },
  cardEyebrow: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  cardFormalName: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 24,
    marginTop: 4,
  },
  factRow: {
    borderBottomColor: colors.stone,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.stone,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
    paddingVertical: 16,
  },
  fact: {
    alignItems: "flex-start",
    flex: 1,
    minWidth: 112,
    paddingHorizontal: 6,
  },
  factLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.1,
    marginTop: 7,
  },
  factValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "600",
    marginTop: 4,
  },
  cardFooter: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    paddingTop: 13,
  },
  cardFootnote: {
    color: colors.muted,
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
  },
  textLink: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 44,
  },
  textLinkLabel: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  emptySearch: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.xl,
    padding: 23,
  },
  searchSelection: {
    alignItems: "flex-start",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.xl,
    borderWidth: 1,
    padding: 23,
  },
  searchSelectionTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 20,
    fontWeight: "700",
  },
  searchSelectionText: {
    color: colors.ink,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
  },
  searchSelectionButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginTop: 15,
    minHeight: 43,
    paddingHorizontal: 17,
  },
  searchSelectionButtonText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
  emptySearchTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 19,
    fontWeight: "700",
    marginTop: 10,
  },
  emptySearchText: {
    color: colors.ink,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
    maxWidth: 600,
  },
  resetButton: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    minHeight: 44,
  },
  resetButtonText: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  researchNote: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    flexDirection: "row",
    gap: 13,
    marginTop: 18,
    padding: 16,
  },
  researchIcon: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: radii.sm,
    height: 37,
    justifyContent: "center",
    width: 37,
  },
  researchCopy: {
    flex: 1,
  },
  researchTitle: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  researchDescription: {
    color: colors.ink,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
});
