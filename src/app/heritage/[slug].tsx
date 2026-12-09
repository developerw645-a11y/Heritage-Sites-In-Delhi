import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Linking,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import {
  getCommonsSearchUrl,
  heritageSiteBySlug,
} from "@/features/heritage/sites";
import { getHeritageProfile } from "@/features/heritage/profiles";
import { getHeritageProfileImage } from "@/features/heritage/profile-images";
import {
  breakpoints,
  colors,
  radii,
  spacing,
  typography,
  typeScale,
} from "@/theme/tokens";

export default function HeritageSiteScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string | string[] }>();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.profileLayout;
  const siteSlug = Array.isArray(slug) ? slug[0] : slug;
  const site = siteSlug ? heritageSiteBySlug.get(siteSlug) : undefined;
  const profile = siteSlug ? getHeritageProfile(siteSlug) : null;
  const profileImage = siteSlug ? getHeritageProfileImage(siteSlug) : null;
  const { isSaved, toggleSaved } = useBookmarks();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {site ? (
            <>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/explore")}
                style={styles.backLink}
              >
                <Ionicons color={colors.forest} name="arrow-back" size={16} />
                <Text style={styles.backLinkText}>Back to all places</Text>
              </Pressable>

              <View style={[styles.hero, isWide && styles.heroWide]}>
                <View style={[styles.artwork, isWide && styles.artworkWide]}>
                  {profileImage ? (
                    <>
                      <Image
                        accessibilityLabel={profileImage.alt}
                        resizeMode="cover"
                        source={profileImage.source}
                        style={styles.profileImage}
                      />
                      <View style={styles.profileImageOverlay}>
                        <Text style={styles.artworkLabel}>DELHI · HERITAGE COLLECTION</Text>
                      </View>
                    </>
                  ) : (
                    <>
                      <View style={styles.artworkRule} />
                      <Ionicons color={colors.gold} name="business-outline" size={64} />
                      <Text style={styles.artworkLabel}>DELHI · HERITAGE COLLECTION</Text>
                      <Text style={styles.artworkFootnote}>
                        Photo search available · no supplied image
                      </Text>
                    </>
                  )}
                </View>
                <View style={[styles.heroCopy, isWide && styles.heroCopyWide]}>
                  <Text style={styles.eyebrow}>{site.type.toUpperCase()}</Text>
                  <Text style={styles.title}>{site.name}</Text>
                  <Text style={styles.location}>Delhi, India</Text>
                  <Text style={styles.intro}>
                    {profile?.story ??
                      "A place in the Delhi Heritage Explorer collection. Verified historical details are still being researched."}
                  </Text>
                  <View style={styles.actions}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{ selected: isSaved(site.slug) }}
                      onPress={() => toggleSaved(site.slug)}
                      style={styles.saveButton}
                    >
                      <Ionicons
                        color={colors.parchment}
                        name={isSaved(site.slug) ? "bookmark" : "bookmark-outline"}
                        size={17}
                      />
                      <Text style={styles.saveButtonText}>
                        {isSaved(site.slug) ? "Saved" : "Save place"}
                      </Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="link"
                      onPress={() =>
                        void Linking.openURL(
                          getCommonsSearchUrl(site.commonsSearchTerm),
                        )
                      }
                      style={styles.sourceButton}
                    >
                      <Ionicons color={colors.forest} name="image-outline" size={17} />
                      <Text style={styles.sourceButtonText}>Browse image sources</Text>
                      <Ionicons color={colors.forest} name="open-outline" size={13} />
                    </Pressable>
                  </View>
                </View>
              </View>

              {profile ? (
                <>
                  <View style={styles.researchCard}>
                    <View style={styles.researchIcon}>
                      <Ionicons color={colors.forest} name="time-outline" size={20} />
                    </View>
                    <View style={styles.researchCopy}>
                      <Text style={styles.researchTitle}>Historical overview</Text>
                      <Text style={styles.researchText}>Period: {profile.period}</Text>
                      {profile.dynasty && (
                        <Text style={styles.researchText}>Dynasty: {profile.dynasty}</Text>
                      )}
                      {profile.patron && (
                        <Text style={styles.researchText}>Patron: {profile.patron}</Text>
                      )}
                      {profile.dates && (
                        <Text style={styles.researchText}>Dates: {profile.dates}</Text>
                      )}
                    </View>
                  </View>
                  {profile.highlights.length > 0 && (
                    <View style={styles.researchCard}>
                      <View style={styles.researchIcon}>
                        <Ionicons color={colors.terracotta} name="list-outline" size={20} />
                      </View>
                      <View style={styles.researchCopy}>
                        <Text style={styles.researchTitle}>Important elements</Text>
                        <Text style={styles.researchText}>
                          {profile.highlights.join(" · ")}
                        </Text>
                      </View>
                    </View>
                  )}
                  <View style={styles.researchCard}>
                    <View style={styles.researchIcon}>
                      <Ionicons color={colors.forest} name="business-outline" size={20} />
                    </View>
                    <View style={styles.researchCopy}>
                      <Text style={styles.researchTitle}>Architecture and significance</Text>
                      <Text style={styles.researchText}>{profile.architecture}</Text>
                      <Text style={styles.researchText}>{profile.significance}</Text>
                    </View>
                  </View>
                  <View style={styles.researchCard}>
                    <View style={styles.researchIcon}>
                      <Ionicons color={colors.terracotta} name="heart-outline" size={20} />
                    </View>
                    <View style={styles.researchCopy}>
                      <Text style={styles.researchTitle}>Memorial connection</Text>
                      <Text style={styles.researchText}>{profile.memorial}</Text>
                    </View>
                  </View>
                  <View style={styles.sourceCard}>
                    <Text style={styles.sourceEyebrow}>SOURCES</Text>
                    <Text style={styles.sourceTerm}>{profile.sources.join(" · ")}</Text>
                  </View>
                </>
              ) : (
                <View style={styles.researchCard}>
                  <View style={styles.researchIcon}>
                    <Ionicons
                      color={colors.forest}
                      name="book-outline"
                      size={20}
                    />
                  </View>
                  <View style={styles.researchCopy}>
                    <Text style={styles.researchTitle}>
                      Historical profile in progress
                    </Text>
                    <Text style={styles.researchText}>
                      Verified history, dates, architectural details, and visitor
                      information have not yet been added for this place. We leave
                      them blank rather than guess. The image link opens a
                      Wikimedia Commons search; check each file&apos;s source and
                      licence before reuse.
                    </Text>
                  </View>
                </View>
              )}

              <View style={styles.sourceCard}>
                <Text style={styles.sourceEyebrow}>IMAGE SOURCE SEARCH</Text>
                <Text style={styles.sourceTerm}>{site.commonsSearchTerm}</Text>
                <Pressable
                  accessibilityRole="link"
                  onPress={() =>
                    void Linking.openURL(
                      getCommonsSearchUrl(site.commonsSearchTerm),
                    )
                  }
                  style={styles.sourceLink}
                >
                  <Text style={styles.sourceLinkText}>
                    Open Wikimedia Commons results
                  </Text>
                  <Ionicons color={colors.forest} name="arrow-forward" size={15} />
                </Pressable>
              </View>
            </>
          ) : (
            <View style={styles.notFound}>
              <Text style={styles.eyebrow}>PLACE NOT FOUND</Text>
              <Text style={styles.title}>That story isn&apos;t in the collection.</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/explore")}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>Browse all places</Text>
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
    maxWidth: 1120,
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
  backLinkText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
  },
  hero: {
    gap: spacing.xl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  heroWide: {
    alignItems: "center",
    flexDirection: "row",
    minHeight: 470,
  },
  artwork: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.xl,
    justifyContent: "center",
    minHeight: 280,
    overflow: "hidden",
    padding: 26,
  },
  artworkWide: {
    flex: 1,
    minHeight: 410,
  },
  profileImage: {
    height: "100%",
    position: "absolute",
    width: "100%",
  },
  profileImageOverlay: {
    alignItems: "center",
    backgroundColor: "rgba(24,61,53,0.78)",
    borderRadius: radii.sm,
    bottom: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 9,
    position: "absolute",
    right: 16,
  },
  artworkRule: {
    backgroundColor: colors.gold,
    height: 1,
    marginBottom: 26,
    opacity: 0.8,
    width: 42,
  },
  artworkLabel: {
    color: colors.parchment,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginTop: 18,
    textAlign: "center",
  },
  artworkFootnote: {
    color: colors.gold,
    fontSize: 10,
    marginTop: 7,
    textAlign: "center",
  },
  heroCopy: {
    justifyContent: "center",
  },
  heroCopyWide: {
    flex: 1,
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
    lineHeight: 48,
    marginTop: 9,
  },
  location: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 7,
  },
  intro: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 18,
    maxWidth: 520,
  },
  actions: {
    alignItems: "flex-start",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 22,
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 17,
  },
  saveButtonText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
  sourceButton: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderColor: "#D5DED7",
    borderRadius: radii.pill,
    borderWidth: 1,
    flexDirection: "row",
    gap: 7,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 15,
  },
  sourceButtonText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
  },
  researchCard: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    flexDirection: "row",
    gap: 13,
    padding: 17,
  },
  researchIcon: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: radii.sm,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  researchCopy: {
    flex: 1,
  },
  researchTitle: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
  },
  researchText: {
    color: colors.ink,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },
  sourceCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: 17,
  },
  sourceEyebrow: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  sourceTerm: {
    color: colors.ink,
    fontSize: 12,
    marginTop: 7,
  },
  sourceLink: {
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    gap: 8,
    minHeight: 44,
    marginTop: 7,
  },
  sourceLinkText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  notFound: {
    alignItems: "flex-start",
    gap: 14,
    paddingVertical: spacing.xl,
  },
});
