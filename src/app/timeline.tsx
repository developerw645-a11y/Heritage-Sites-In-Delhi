import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import { getHeritageProfileImage } from "@/features/heritage/profile-images";
import { timelineDynasties, timelineEvents, timelinePeriods, searchTimelineEvents, type TimelineEvent } from "@/features/timeline/data";
import { breakpoints, colors, radii, spacing, typography, typeScale } from "@/theme/tokens";

export default function HistoricalTimelineScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const [query, setQuery] = useState("");
  const [periodId, setPeriodId] = useState("all");
  const [dynasty, setDynasty] = useState("all");
  const [eventType, setEventType] = useState("all");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const filteredEvents = useMemo(
    () => searchTimelineEvents(query, periodId, dynasty, eventType),
    [query, periodId, dynasty, eventType],
  );
  const selectedEvent = filteredEvents.find((event) => event.id === selectedEventId) ??
    (filteredEvents.length === 1 ? filteredEvents[0] : null);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.eyebrow}>CHRONICLES OF DELHI</Text>
          <Text style={styles.title}>Historical Timeline</Text>
          <Text style={styles.description}>
            Explore documented and approximate milestones from ancient Delhi to Independent India.
          </Text>

          <View style={styles.searchBox}>
            <Ionicons color={colors.forest} name="search-outline" size={19} />
            <TextInput
              accessibilityLabel="Search timeline events, rulers and monuments"
              onChangeText={setQuery}
              placeholder="Search the timeline"
              placeholderTextColor={colors.muted}
              style={styles.searchInput}
              value={query}
            />
            {query.length > 0 && (
              <Pressable accessibilityLabel="Clear timeline search" accessibilityRole="button" onPress={() => setQuery("")} style={styles.clearButton}>
                <Ionicons color={colors.muted} name="close-circle" size={18} />
              </Pressable>
            )}
          </View>

          <Text style={styles.filterHeading}>HISTORICAL PERIOD</Text>
          <ScrollView horizontal={!isWide} contentContainerStyle={styles.filterRow} showsHorizontalScrollIndicator={false}>
            <FilterChip active={periodId === "all"} label="All periods" onPress={() => setPeriodId("all")} />
            {timelinePeriods.map((period) => (
              <FilterChip active={periodId === period.id} key={period.id} label={period.name} onPress={() => setPeriodId(period.id)} />
            ))}
          </ScrollView>

          <Text style={styles.filterHeading}>DYNASTY AND EVENT TYPE</Text>
          <ScrollView horizontal={!isWide} contentContainerStyle={styles.filterRow} showsHorizontalScrollIndicator={false}>
            <FilterChip active={dynasty === "all"} label="All dynasties" onPress={() => setDynasty("all")} />
            {timelineDynasties.map((item) => (
              <FilterChip active={dynasty === item.name} key={item.id} label={item.name} onPress={() => setDynasty(item.name)} />
            ))}
            <FilterChip active={eventType === "all"} label="All event types" onPress={() => setEventType("all")} />
            {(["Political","Construction","Restoration","Cultural","Independence","Colonial"] as const).map((type) => (
              <FilterChip active={eventType === type} key={type} label={type} onPress={() => setEventType(type)} />
            ))}
          </ScrollView>

          <View style={styles.resultHeader}>
            <Text style={styles.resultCount}>{filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}</Text>
            {((periodId !== "all" || dynasty !== "all" || eventType !== "all" || query) ? (
              <Pressable accessibilityRole="button" onPress={() => { setQuery(""); setPeriodId("all"); setDynasty("all"); setEventType("all"); }} style={styles.resetButton}>
                <Text style={styles.resetText}>Reset filters</Text>
              </Pressable>
            ) : null)}
          </View>

          {filteredEvents.length > 0 ? (
            <ScrollView
              horizontal={isWide}
              contentContainerStyle={[styles.timelineList, isWide ? styles.timelineListWide : styles.timelineListMobile]}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
            >
              {filteredEvents.map((event, index) => (
                <TimelineCard
                  key={event.id}
                  event={event}
                  index={index}
                  isWide={isWide}
                  selected={selectedEvent?.id === event.id}
                  onPress={() => setSelectedEventId(event.id)}
                />
              ))}
            </ScrollView>
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons color={colors.terracotta} name="search-outline" size={28} />
              <Text style={styles.emptyTitle}>No timeline events match</Text>
              <Text style={styles.emptyText}>Try a broader period, dynasty or search term.</Text>
            </View>
          )}

          {selectedEvent && (
            <EventDetail event={selectedEvent} onOpenProfile={(slug) => router.push({ pathname: "/heritage/[slug]", params: { slug } })} onOpenMap={() => router.push("/map")} onOpenQuiz={() => router.push("/section/games")} />
          )}

          <View style={styles.dynastySection}>
            <Text style={styles.sectionEyebrow}>RULERS AND DYNASTIES</Text>
            <Text style={styles.sectionTitle}>Explore the powers that shaped Delhi</Text>
            <View style={styles.dynastyGrid}>
              {timelineDynasties.map((item) => (
                <Pressable
                  accessibilityRole="button"
                  key={item.id}
                  onPress={() => {
                    setDynasty(item.name);
                    setSelectedEventId(null);
                  }}
                  style={styles.dynastyCard}
                >
                  <Text style={styles.dynastyName}>{item.name}</Text>
                  <Text style={styles.dynastyDates}>{item.startYear}–{item.endYear}</Text>
                  <Text style={styles.dynastyText}>{item.description}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function FilterChip({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.filterChip, active && styles.filterChipActive]}>
      <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function TimelineCard({ event, index, isWide, selected, onPress }: { event: TimelineEvent; index: number; isWide: boolean; selected: boolean; onPress: () => void }) {
  const image = event.relatedSiteSlugs[0] ? getHeritageProfileImage(event.relatedSiteSlugs[0]) : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: selected }}
      onPress={onPress}
      style={[styles.eventCard, isWide ? styles.eventCardWide : styles.eventCardMobile, selected && styles.eventCardSelected]}
    >
      <View style={styles.eventRail}>
        <Text style={styles.eventIndex}>{String(index + 1).padStart(2,"0")}</Text>
        <View style={styles.eventDot} />
      </View>
      {image && (
        <Image accessibilityLabel={image.alt} resizeMode="cover" source={image.source} style={styles.eventImage} />
      )}
      <View style={styles.eventContent}>
        <Text style={styles.eventDate}>{event.dateLabel}</Text>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text numberOfLines={3} style={styles.eventSummary}>{event.summary}</Text>
        <View style={styles.eventMeta}>
          <Text style={styles.eventType}>{event.eventType}</Text>
          {event.datePrecision !== "documented" && <Text style={styles.precision}>{event.datePrecision}</Text>}
        </View>
      </View>
    </Pressable>
  );
}

function EventDetail({ event, onOpenProfile, onOpenMap, onOpenQuiz }: { event: TimelineEvent; onOpenProfile: (slug: string) => void; onOpenMap: () => void; onOpenQuiz: () => void }) {
  return (
    <View style={styles.detailCard}>
      <View style={styles.detailTop}>
        <View style={styles.detailCopy}>
          <Text style={styles.detailEyebrow}>{event.periodId.replaceAll("-", " ").toUpperCase()} · {event.dateLabel}</Text>
          <Text style={styles.detailTitle}>{event.title}</Text>
        </View>
        <View style={[styles.precisionBadge, event.datePrecision === "documented" ? styles.documentedBadge : styles.approximateBadge]}>
          <Text style={styles.precisionBadgeText}>{event.datePrecision}</Text>
        </View>
      </View>
      <Text style={styles.detailText}>{event.detail}</Text>
      {event.ruler && <Text style={styles.detailLabel}>Ruler / patron: {event.ruler}</Text>}
      {event.dynasty && <Text style={styles.detailLabel}>Dynasty: {event.dynasty}</Text>}
      {event.people.length > 0 && <Text style={styles.detailLabel}>People: {event.people.join(" · ")}</Text>}
      <Text style={styles.detailLabel}>Historical consequences: {event.consequences}</Text>
      {event.relatedSiteSlugs.length > 0 && (
        <View style={styles.detailActions}>
          {event.relatedSiteSlugs.map((slug) => (
            <Pressable accessibilityRole="button" key={slug} onPress={() => onOpenProfile(slug)} style={styles.detailButtonPrimary}>
              <Text style={styles.detailButtonPrimaryText}>Open monument profile</Text>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" onPress={onOpenMap} style={styles.detailButtonSecondary}>
            <Text style={styles.detailButtonSecondaryText}>View map</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onOpenQuiz} style={styles.detailButtonSecondary}>
            <Text style={styles.detailButtonSecondaryText}>Start period quiz</Text>
          </Pressable>
        </View>
      )}
      <View style={styles.sources}>
        <Text style={styles.sourceLabel}>REFERENCES</Text>
        {event.sources.map((source) => (
          <Text key={source.url} style={styles.sourceText}>· {source.name}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.parchment, flex: 1 },
  scrollContent: { paddingBottom: spacing.xxl },
  content: { alignSelf: "center", maxWidth: 1180, paddingHorizontal: spacing.md, paddingTop: spacing.xl, width: "100%" },
  eyebrow: { color: colors.terracotta, fontSize: 10, fontWeight: "800", letterSpacing: 1.6 },
  title: { color: colors.forest, fontFamily: typography.display, fontSize: typeScale.title, fontWeight: "700", marginTop: 7 },
  description: { color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 8, maxWidth: 650 },
  searchBox: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.md, borderWidth: 1, flexDirection: "row", gap: 9, marginTop: 20, minHeight: 50, paddingHorizontal: 13 },
  searchInput: { color: colors.ink, flex: 1, fontSize: 14, minHeight: 48 },
  clearButton: { alignItems: "center", height: 40, justifyContent: "center", width: 40 },
  filterHeading: { color: colors.muted, fontSize: 9, fontWeight: "800", letterSpacing: 1.2, marginTop: 16 },
  filterRow: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 7, paddingBottom: 4, paddingTop: 8 },
  filterChip: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.pill, borderWidth: 1, justifyContent: "center", minHeight: 36, paddingHorizontal: 12 },
  filterChipActive: { backgroundColor: colors.forest, borderColor: colors.forest },
  filterChipText: { color: colors.ink, fontSize: 10, fontWeight: "600" },
  filterChipTextActive: { color: colors.parchment },
  resultHeader: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginTop: 14 },
  resultCount: { color: colors.forest, fontSize: 12, fontWeight: "800" },
  resetButton: { minHeight: 40, justifyContent: "center", paddingHorizontal: 8 },
  resetText: { color: colors.terracotta, fontSize: 11, fontWeight: "700" },
  timelineList: { marginTop: 12 },
  timelineListWide: { flexDirection: "row", gap: 12, paddingBottom: 16, paddingRight: 20 },
  timelineListMobile: { flexDirection: "column", gap: 12, paddingBottom: 16 },
  eventCard: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, overflow: "hidden" },
  eventCardWide: { minHeight: 330, width: 310 },
  eventCardMobile: { width: "100%" },
  eventCardSelected: { borderColor: colors.gold, borderWidth: 2 },
  eventRail: { alignItems: "center", backgroundColor: colors.forestTint, flexDirection: "row", height: 44, justifyContent: "space-between", paddingHorizontal: 14 },
  eventIndex: { color: colors.terracotta, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  eventDot: { backgroundColor: colors.gold, borderRadius: 8, height: 12, width: 12 },
  eventImage: { backgroundColor: colors.stone, height: 138, width: "100%" },
  eventContent: { flex: 1, padding: 14 },
  eventDate: { color: colors.terracotta, fontSize: 10, fontWeight: "800", letterSpacing: 0.8 },
  eventTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 18, fontWeight: "700", lineHeight: 23, marginTop: 6 },
  eventSummary: { color: colors.ink, fontSize: 11, lineHeight: 17, marginTop: 7 },
  eventMeta: { alignItems: "center", flexDirection: "row", gap: 7, marginTop: 10 },
  eventType: { backgroundColor: colors.parchment, borderRadius: radii.pill, color: colors.forest, fontSize: 9, fontWeight: "800", paddingHorizontal: 8, paddingVertical: 5 },
  precision: { color: colors.muted, fontSize: 9, fontStyle: "italic", textTransform: "capitalize" },
  emptyCard: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, marginTop: 12, padding: 28 },
  emptyTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 19, fontWeight: "700", marginTop: 8 },
  emptyText: { color: colors.muted, fontSize: 12, marginTop: 5, textAlign: "center" },
  detailCard: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, marginTop: 16, padding: 18 },
  detailTop: { alignItems: "flex-start", flexDirection: "row", justifyContent: "space-between", gap: 10 },
  detailCopy: { flex: 1 },
  detailEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  detailTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 24, fontWeight: "700", marginTop: 5 },
  precisionBadge: { borderRadius: radii.pill, paddingHorizontal: 9, paddingVertical: 6 },
  documentedBadge: { backgroundColor: colors.forestTint },
  approximateBadge: { backgroundColor: colors.parchment },
  precisionBadgeText: { color: colors.forest, fontSize: 9, fontWeight: "800", textTransform: "capitalize" },
  detailText: { color: colors.ink, fontSize: 13, lineHeight: 21, marginTop: 12 },
  detailLabel: { color: colors.ink, fontSize: 12, lineHeight: 19, marginTop: 8 },
  detailActions: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
  detailButtonPrimary: { alignItems: "center", backgroundColor: colors.forest, borderRadius: radii.pill, justifyContent: "center", minHeight: 44, paddingHorizontal: 14 },
  detailButtonPrimaryText: { color: colors.parchment, fontSize: 11, fontWeight: "800" },
  detailButtonSecondary: { alignItems: "center", backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.pill, borderWidth: 1, justifyContent: "center", minHeight: 44, paddingHorizontal: 14 },
  detailButtonSecondaryText: { color: colors.forest, fontSize: 11, fontWeight: "800" },
  sources: { borderTopColor: colors.stone, borderTopWidth: 1, marginTop: 14, paddingTop: 12 },
  sourceLabel: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  sourceText: { color: colors.muted, fontSize: 10, lineHeight: 16, marginTop: 3 },
  dynastySection: { marginTop: 28 },
  sectionEyebrow: { color: colors.terracotta, fontSize: 9, fontWeight: "800", letterSpacing: 1.4 },
  sectionTitle: { color: colors.forest, fontFamily: typography.display, fontSize: 24, fontWeight: "700", marginTop: 6 },
  dynastyGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 },
  dynastyCard: { backgroundColor: colors.white, borderColor: colors.stone, borderRadius: radii.lg, borderWidth: 1, flexBasis: "47%", flexGrow: 1, minHeight: 150, padding: 14 },
  dynastyName: { color: colors.forest, fontFamily: typography.display, fontSize: 17, fontWeight: "700" },
  dynastyDates: { color: colors.terracotta, fontSize: 10, fontWeight: "800", marginTop: 5 },
  dynastyText: { color: colors.ink, fontSize: 11, lineHeight: 17, marginTop: 8 },
});
