import { useRouter } from "expo-router";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { HeritagePhoto } from "@/components/heritage-photo";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { useBookmarks } from "@/features/bookmarks/bookmarks-provider";
import { qutubMinar } from "@/features/heritage/qutub-minar";
import {
  breakpoints,
  colors,
  radii,
  spacing,
  typography,
  typeScale,
} from "@/theme/tokens";

const qutubMinarImage = require("../../../assets/images/qutub-minar.jpg");

export default function QutubMinarScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.profileLayout;
  const { isSaved, toggleSaved } = useBookmarks();
  const saved = isSaved(qutubMinar.slug);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to Discover"
            onPress={() => router.push("/")}
            style={styles.backButton}
          >
            <Text style={styles.backText}>←  DISCOVER</Text>
          </Pressable>

          <View style={[styles.hero, isWide && styles.heroWide]}>
            <View style={[styles.heroCopy, isWide && styles.heroCopyWide]}>
              <Text style={styles.eyebrow}>A DELHI HERITAGE PROFILE</Text>
              <Text style={styles.title}>{qutubMinar.name}</Text>
              <Text style={styles.formalName}>{qutubMinar.formalName}</Text>
              <Text style={styles.place}>{qutubMinar.place}</Text>
              <Text style={styles.intro}>{qutubMinar.description}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  saved ? "Remove Qutub Minar from saved places" : "Save Qutub Minar"
                }
                accessibilityState={{ selected: saved }}
                onPress={() => toggleSaved(qutubMinar.slug)}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>
                  {saved ? "◆  Saved to your places" : "◇  Save this place"}
                </Text>
              </Pressable>
            </View>
            <View style={[styles.artwork, isWide && styles.artworkWide]}>
              <HeritagePhoto
                image={qutubMinarImage}
                imageLabel={qutubMinar.imageAlt}
                resizeMode="contain"
                style={styles.heroPhoto}
              >
                <View style={styles.photoLabel}>
                  <Text style={styles.photoLabelText}>THE MONUMENT TODAY</Text>
                </View>
                <View style={styles.photoCaption}>
                  <Text style={styles.photoCaptionTitle}>Qutb Minar, Delhi</Text>
                  <Text style={styles.photoCaptionBody}>
                    Photograph by {qutubMinar.imageCredit}
                  </Text>
                </View>
              </HeritagePhoto>
              <Pressable
                accessibilityRole="link"
                onPress={() => void Linking.openURL(qutubMinar.imageSourceUrl)}
                style={styles.imageCredit}
              >
                <Text style={styles.imageCreditText}>
                  Image: {qutubMinar.imageCredit} · {qutubMinar.imageLicense}
                </Text>
                <Text style={styles.imageCreditLink}>View license ↗</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.factGrid}>
            <Fact label="PERIOD" value={qutubMinar.era} />
            <Fact label="HEIGHT" value={qutubMinar.height} />
            <Fact label="MATERIAL" value={qutubMinar.material} />
          </View>

          <View style={styles.article}>
            <Text style={styles.eyebrow}>THE ARCHITECTURE</Text>
            <Text style={styles.sectionTitle}>A tower that narrows skyward</Text>
            <Text style={styles.body}>{qutubMinar.architecture}</Text>
            <View style={styles.measurementRow}>
              <Measurement label="AT THE BASE" value={qutubMinar.baseDiameter} />
              <View style={styles.measurementDivider} />
              <Measurement label="AT THE PEAK" value={qutubMinar.peakDiameter} />
            </View>

            <View style={styles.articleSection}>
              <Text style={styles.eyebrow}>THE WIDER ENSEMBLE</Text>
              <Text style={styles.sectionTitle}>More than a single monument</Text>
              <Text style={styles.body}>{qutubMinar.surroundingMonuments}</Text>
            </View>

            <View style={styles.sourceCard}>
              <Text style={styles.sourceEyebrow}>READ THE PRIMARY REFERENCE</Text>
              <Text style={styles.sourceTitle}>{qutubMinar.sourceName}</Text>
              <Text style={styles.sourceDescription}>
                This profile paraphrases the UNESCO property description. Visitor
                hours, ticket prices, and current access details are not provided.
              </Text>
              <Pressable
                accessibilityRole="link"
                onPress={() => {
                  void Linking.openURL(qutubMinar.sourceUrl);
                }}
                style={styles.sourceLink}
              >
                <Text style={styles.sourceLinkText}>Open UNESCO entry  ↗</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.factLabel}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

function Measurement({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.measurement}>
      <Text style={styles.measurementLabel}>{label}</Text>
      <Text style={styles.measurementValue}>{value}</Text>
    </View>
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
    maxWidth: 1180,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  backButton: {
    alignSelf: "flex-start",
    justifyContent: "center",
    minHeight: 44,
    paddingRight: 12,
  },
  backText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  hero: {
    gap: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  heroWide: {
    alignItems: "center",
    flexDirection: "row",
    gap: 48,
    paddingBottom: 52,
    paddingTop: spacing.lg,
  },
  heroCopy: {
    alignItems: "flex-start",
  },
  heroCopyWide: {
    flex: 1,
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
    fontSize: typeScale.display,
    fontWeight: "700",
    letterSpacing: -1.4,
    marginTop: 10,
  },
  formalName: {
    color: colors.ink,
    fontFamily: typography.displaySemibold,
    fontSize: 19,
    lineHeight: 27,
    marginTop: 6,
  },
  place: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
  },
  intro: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
    maxWidth: 540,
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    justifyContent: "center",
    marginTop: 20,
    minHeight: 48,
    paddingHorizontal: 20,
  },
  saveButtonText: {
    color: colors.parchment,
    fontSize: 13,
    fontWeight: "700",
  },
  artwork: {
    alignSelf: "stretch",
  },
  artworkWide: {
    flex: 1,
  },
  heroPhoto: {
    height: 455,
    justifyContent: "space-between",
    padding: 18,
  },
  photoLabel: {
    alignSelf: "flex-start",
    backgroundColor: colors.parchment,
    borderRadius: radii.pill,
    justifyContent: "center",
    minHeight: 34,
    paddingHorizontal: 13,
  },
  photoLabelText: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
  photoCaption: {
    alignSelf: "flex-start",
    paddingBottom: 4,
  },
  photoCaptionTitle: {
    color: colors.white,
    fontFamily: typography.display,
    fontSize: 24,
    fontWeight: "700",
  },
  photoCaptionBody: {
    color: colors.white,
    fontSize: 12,
    marginTop: 4,
    opacity: 0.9,
  },
  imageCredit: {
    alignItems: "center",
    alignSelf: "flex-end",
    flexDirection: "row",
    gap: 10,
    justifyContent: "flex-end",
    minHeight: 38,
    paddingHorizontal: 4,
  },
  imageCreditText: {
    color: colors.muted,
    fontSize: 10,
  },
  imageCreditLink: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  factGrid: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  fact: {
    flexBasis: "33.333%",
    minWidth: 100,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  factLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  factValue: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 6,
  },
  article: {
    alignSelf: "center",
    maxWidth: 760,
    paddingTop: 48,
    width: "100%",
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: typography.display,
    fontSize: typeScale.heading,
    fontWeight: "700",
    lineHeight: 34,
    marginTop: 8,
  },
  body: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 25,
    marginTop: 12,
  },
  measurementRow: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.md,
    flexDirection: "row",
    marginTop: 22,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  measurement: {
    flex: 1,
  },
  measurementLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.1,
  },
  measurementValue: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 21,
    fontWeight: "700",
    marginTop: 6,
  },
  measurementDivider: {
    backgroundColor: colors.forest,
    height: 38,
    marginHorizontal: 16,
    opacity: 0.15,
    width: 1,
  },
  articleSection: {
    marginTop: 42,
  },
  sourceCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    marginTop: 42,
    padding: 22,
  },
  sourceEyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  sourceTitle: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
  },
  sourceDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  sourceLink: {
    alignSelf: "flex-start",
    justifyContent: "center",
    marginTop: 10,
    minHeight: 44,
  },
  sourceLinkText: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});
