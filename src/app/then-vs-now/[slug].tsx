import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Image, Linking, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { ComparisonSliderPlaceholder } from "@/components/then-vs-now/comparison-slider";
import { getHeritageProfileImage } from "@/features/heritage/profile-images";
import { comparisonRecords, getComparisonStatusLabel } from "@/features/then-vs-now/data";
import { getThenImage } from "@/features/then-vs-now/historical-images";
import { breakpoints, colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

type Mode = "slider" | "side" | "periods";

export default function DestinationComparisonScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string | string[] }>();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const record = useMemo(() => comparisonRecords.find((item) => item.slug === (Array.isArray(slug) ? slug[0] : slug)), [slug]);
  const [mode, setMode] = useState<Mode>("slider");
  const historicalImage = record ? getThenImage(record.slug) : null;
  const historicalSourcePage = historicalImage?.sourcePage;
  const profileImage = record ? getHeritageProfileImage(record.slug) : null;

  if (!record) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top","left","right"]}>
        <SiteHeader />
        <View style={styles.notFound}><Text style={styles.eyebrow}>COMPARISON NOT FOUND</Text><Text style={styles.title}>No Then vs Now record exists for this destination.</Text></View>
        <MobileNavigation />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top","left","right"]}>
      <SiteHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Pressable accessibilityRole="button" onPress={() => router.push("/then-vs-now")} style={styles.backLink}>
            <Ionicons color={colors.forest} name="arrow-back" size={16} />
            <Text style={styles.backText}>All Then vs Now destinations</Text>
          </Pressable>

          <Text style={styles.eyebrow}>{record.category.toUpperCase()}</Text>
          <Text style={styles.title}>{record.name}</Text>
          <Text style={styles.subtitle}>THEN VS NOW — DELHI THROUGH TIME</Text>

          <View style={[styles.modeRow, isWide && styles.modeRowWide]}>
            <ModeButton active={mode === "slider"} label="Before & After" onPress={() => setMode("slider")} />
            <ModeButton active={mode === "side"} label="Side by Side" onPress={() => setMode("side")} />
            <ModeButton active={mode === "periods"} label="Multi-period" onPress={() => setMode("periods")} />
          </View>

          {mode === "slider" && (
            <ComparisonSliderPlaceholder
              status={getComparisonStatusLabel(record.status)}
              historicalImage={historicalImage?.source}
              historicalAlt={historicalImage?.alt}
              historicalLabel={historicalImage?.label}
              presentImage={profileImage?.source}
              presentAlt={profileImage?.alt}
            />
          )}
          {mode === "side" && (
            <View style={[styles.sideGrid, isWide && styles.sideGridWide]}>
              <ImageStatusPanel label={historicalImage?.label ?? "THEN"} date={historicalImage?.date ?? record.historicalDate} text={historicalImage?.attribution ?? "No THEN image is available for this destination yet."} image={historicalImage?.source} alt={historicalImage?.alt} />
              <ImageStatusPanel label="NOW" date={record.presentDate} text={record.present} image={profileImage?.source} alt={profileImage?.alt} />
            </View>
          )}
          {mode === "periods" && (
            <View style={styles.periodGrid}>
              {record.subjects.map((subject) => (
                <View key={subject.name} style={styles.periodCard}>
                  <View style={styles.periodVisual}>
                    <Ionicons color={colors.gold} name="images-outline" size={28} />
                  </View>
                  <Text style={styles.periodName}>{subject.name}</Text>
                  <Text style={styles.periodText}>{subject.description}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.statusCard}>
            <Ionicons color={colors.terracotta} name="information-circle-outline" size={20} />
            <View style={styles.statusCopy}>
              <Text style={styles.statusTitle}>{getComparisonStatusLabel(record.status)}</Text>
              <Text style={styles.statusText}>{historicalImage?.kind === "archival"
                ? `Archival image: ${historicalImage.attribution} It is a historical reference, not a confirmed viewpoint match with the present-day image.`
                : "This user-supplied THEN reference is shown as provided; its original source, date, viewpoint, and reuse permission remain unverified."}</Text>
              {historicalSourcePage ? (
                <Pressable accessibilityRole="link" onPress={() => void Linking.openURL(historicalSourcePage)} style={styles.sourceLink}>
                  <Text style={styles.sourceLinkText}>View image source and licence</Text>
                  <Ionicons color={colors.forest} name="open-outline" size={14} />
                </Pressable>
              ) : null}
            </View>
          </View>

          <View style={styles.storyCard}>
            <Text style={styles.sectionEyebrow}>WHAT CHANGED THROUGH TIME?</Text>
            <Text style={styles.sectionTitle}>Transformation</Text>
            <Text style={styles.storyText}>{record.transformation}</Text>
            <View style={styles.storyGrid}>
              <StoryItem title="Historical context" text={record.historical} />
              <StoryItem title="Present-day condition" text={record.present} />
              <StoryItem title="Features that survived" text={record.surviving} />
              <StoryItem title="Features that changed" text={record.changed} />
              <StoryItem title="Restoration and conservation" text={record.restored} />
            </View>
          </View>

          <View style={styles.linkRow}>
            <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/heritage/[slug]", params: { slug: record.slug } })} style={styles.primaryLink}>
              <Text style={styles.primaryLinkText}>Open monument profile</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => router.push("/timeline")} style={styles.secondaryLink}>
              <Text style={styles.secondaryLinkText}>Open historical timeline</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => router.push("/map")} style={styles.secondaryLink}>
              <Text style={styles.secondaryLinkText}>View heritage map</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function ModeButton({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.modeButton, active && styles.modeButtonActive]}><Text style={[styles.modeButtonText, active && styles.modeButtonTextActive]}>{label}</Text></Pressable>;
}

function ImageStatusPanel({ label, date, text, image, alt }: { label: string; date: string | null; text: string; image?: React.ComponentProps<typeof Image>["source"]; alt?: string }) {
  return (
    <View style={styles.imageStatusPanel}>
      <View style={styles.imageStatusVisual}>
        {image ? <Image accessibilityLabel={alt} resizeMode="cover" source={image} style={styles.imageStatusImage} /> : null}
        <Text style={[styles.imageStatusLabel, image ? styles.imageStatusLabelOverlay : null]}>{label}</Text>
      </View>
      <Text style={styles.imageStatusDate}>{date ?? "Date pending archival research"}</Text>
      <Text style={styles.imageStatusText}>{text}</Text>
    </View>
  );
}

function StoryItem({ title, text }: { title: string; text: string }) {
  return <View style={styles.storyItem}><Text style={styles.storyItemTitle}>{title}</Text><Text style={styles.storyItemText}>{text}</Text></View>;
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.parchment, flex: 1 },
  scrollContent: { paddingBottom: spacing.xxl },
  content: { alignSelf: "center", maxWidth: 1180, paddingHorizontal: spacing.md, paddingTop: spacing.md, width: "100%" },
  notFound: { flex: 1, justifyContent: "center", padding: 20 },
  backLink: { alignItems: "center", alignSelf: "flex-start", flexDirection: "row", gap: 7, minHeight: 44, paddingRight: 12 },
  backText: { color: colors.forest, fontSize: 12, fontWeight: "700" },
  eyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1.3, marginTop: 8 },
  title: { color: colors.forest, fontFamily: typography.display, fontSize: typeScale.title, fontWeight: "700", marginTop: 7 },
  subtitle: { color: colors.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginTop: 5 },
  modeRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12, marginTop: 18 },
  modeRowWide: { flexWrap: "nowrap" },
  modeButton: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.pill, borderWidth: 1, justifyContent: "center", minHeight: 42, paddingHorizontal: 14 },
  modeButtonActive: { backgroundColor: colors.forest, borderColor: colors.forest },
  modeButtonText: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  modeButtonTextActive: { color: colors.parchment },
  sideGrid: { flexDirection: "column", gap: 12 },
  sideGridWide: { flexDirection: "row" },
  imageStatusPanel: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, flex: 1, overflow: "hidden", padding: 12 },
  imageStatusVisual: { alignItems: "center", backgroundColor: colors.stone, borderRadius: radii.md, height: 260, justifyContent: "center" },
  imageStatusImage: { height: "100%", position: "absolute", width: "100%" },
  imageStatusLabel: { backgroundColor: colors.white, borderRadius: radii.pill, color: colors.forest, fontSize: 10, fontWeight: "800", letterSpacing: 1, paddingHorizontal: 10, paddingVertical: 7 },
  imageStatusLabelOverlay: { position: "absolute", right: 10, top: 10 },
  imageStatusDate: { color: colors.terracotta, fontSize: 9, fontWeight: "800", marginTop: 10 },
  imageStatusText: { color: colors.ink, fontSize: 11, lineHeight: 17, marginTop: 5 },
  periodGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  periodCard: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, flexBasis: "48%", flexGrow: 1, minHeight: 180, overflow: "hidden", padding: 10 },
  periodVisual: { alignItems: "center", backgroundColor: colors.forestTint, borderRadius: radii.md, height: 100, justifyContent: "center" },
  periodName: { color: colors.forest, fontSize: 12, fontWeight: "800", marginTop: 8 },
  periodText: { color: colors.muted, fontSize: 9, lineHeight: 14, marginTop: 4 },
  statusCard: { alignItems: "flex-start", backgroundColor: colors.forestTint, borderRadius: radii.lg, flexDirection: "row", gap: 10, marginTop: 14, padding: 14 },
  statusCopy: { flex: 1 },
  statusTitle: { color: colors.forest, fontSize: 12, fontWeight: "800" },
  statusText: { color: colors.ink, fontSize: 11, lineHeight: 18, marginTop: 4 },
  sourceLink: { alignItems: "center", alignSelf: "flex-start", flexDirection: "row", gap: 5, marginTop: 8, minHeight: 36 },
  sourceLinkText: { color: colors.forest, fontSize: 11, fontWeight: "700", textDecorationLine: "underline" },
  storyCard: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, marginTop: 14, padding: 16 },
  sectionEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  sectionTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 24, fontWeight: "700", marginTop: 5 },
  storyText: { color: colors.ink, fontSize: 13, lineHeight: 21, marginTop: 8 },
  storyGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  storyItem: { backgroundColor: colors.parchment, borderRadius: radii.md, flexBasis: "48%", flexGrow: 1, minHeight: 120, padding: 12 },
  storyItemTitle: { color: colors.forest, fontSize: 11, fontWeight: "800" },
  storyItemText: { color: colors.ink, fontSize: 10, lineHeight: 16, marginTop: 6 },
  linkRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
  primaryLink: { alignItems: "center", backgroundColor: colors.forest, borderRadius: radii.pill, justifyContent: "center", minHeight: 44, paddingHorizontal: 14 },
  primaryLinkText: { color: colors.parchment, fontSize: 11, fontWeight: "800" },
  secondaryLink: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.pill, borderWidth: 1, justifyContent: "center", minHeight: 44, paddingHorizontal: 14 },
  secondaryLinkText: { color: colors.forest, fontSize: 11, fontWeight: "800" },
});
