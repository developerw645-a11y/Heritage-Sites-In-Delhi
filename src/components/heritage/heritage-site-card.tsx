import Ionicons from "@expo/vector-icons/Ionicons";
import { Linking, Pressable, StyleSheet, View, useWindowDimensions } from "react-native";
import { AppText as Text } from "@/components/app-text";
import {
  getCommonsSearchUrl,
  type HeritageSite,
} from "@/features/heritage/sites";
import { getHeritageProfile } from "@/features/heritage/profiles";
import { breakpoints, colors, radii, spacing, typography } from "@/theme/tokens";

const iconsByType: Record<string, keyof typeof Ionicons.glyphMap> = {
  Church: "business-outline",
  Dargah: "moon-outline",
  Fort: "shield-outline",
  Garden: "leaf-outline",
  "Heritage garden": "leaf-outline",
  "Historic district": "map-outline",
  "Historic gate": "enter-outline",
  "Historic house": "home-outline",
  "Historic complex": "business-outline",
  "Historic site": "business-outline",
  "House of worship": "flower-outline",
  "Minaret and complex": "business-outline",
  Memorial: "flower-outline",
  "Mosque and tomb": "business-outline",
  Mosque: "business-outline",
  Museum: "images-outline",
  "Museum and memorial": "images-outline",
  Observatory: "telescope-outline",
  "Archaeological park": "leaf-outline",
  "Civic landmark": "business-outline",
  "Government residence": "business-outline",
  Gurudwara: "sunny-outline",
  Stepwell: "water-outline",
  Temple: "flower-outline",
  Tower: "business-outline",
  Tomb: "business-outline",
};

type HeritageSiteCardProps = {
  site: HeritageSite;
  saved: boolean;
  onOpen: () => void;
  onToggleSaved: () => void;
};

export function HeritageSiteCard({
  site,
  saved,
  onOpen,
  onToggleSaved,
}: HeritageSiteCardProps) {
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const icon = iconsByType[site.type] ?? "business-outline";

  return (
    <View style={[styles.card, isWide && styles.cardWide]}>
      <View style={styles.cardTop}>
        <View style={styles.typeMark}>
          <Ionicons color={colors.gold} name={icon} size={22} />
        </View>
        <View style={styles.cardTopCopy}>
          <Text style={styles.typeLabel}>{site.type.toUpperCase()}</Text>
          <Text style={styles.locationLabel}>DELHI · CURATED COLLECTION</Text>
        </View>
        <Pressable
          accessibilityLabel={`${saved ? "Remove" : "Save"} ${site.name}`}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          onPress={onToggleSaved}
          style={styles.bookmarkButton}
        >
          <Ionicons
            color={saved ? colors.terracotta : colors.forest}
            name={saved ? "bookmark" : "bookmark-outline"}
            size={18}
          />
        </Pressable>
      </View>

      <Pressable
        accessibilityLabel={`Open ${site.name} profile`}
        accessibilityRole="button"
        onPress={onOpen}
        style={styles.mainButton}
      >
        <Text style={styles.siteName}>{site.name}</Text>
        <Text style={styles.profileNote}>
          {getHeritageProfile(site.slug)
            ? "Historical profile available"
            : "Profile details being researched"}
        </Text>
      </Pressable>

      <View style={styles.cardFooter}>
        <Pressable
          accessibilityLabel={`Open the ${site.name} profile`}
          accessibilityRole="button"
          onPress={onOpen}
          style={styles.profileLink}
        >
          <Text style={styles.profileLinkText}>View place</Text>
          <Ionicons color={colors.forest} name="arrow-forward" size={14} />
        </Pressable>
        <Pressable
          accessibilityLabel={`Find image sources for ${site.name} on Wikimedia Commons`}
          accessibilityRole="link"
          onPress={() => void Linking.openURL(getCommonsSearchUrl(site.commonsSearchTerm))}
          style={styles.imageLink}
        >
          <Ionicons color={colors.muted} name="image-outline" size={14} />
          <Text style={styles.imageLinkText}>Image sources</Text>
          <Ionicons color={colors.muted} name="open-outline" size={11} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexBasis: "100%",
    flexGrow: 1,
    marginBottom: spacing.sm,
    padding: 17,
  },
  cardWide: {
    flexBasis: "47%",
    maxWidth: "49%",
  },
  cardTop: {
    alignItems: "center",
    flexDirection: "row",
    gap: 11,
  },
  typeMark: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.md,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  cardTopCopy: {
    flex: 1,
    gap: 4,
  },
  typeLabel: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.15,
  },
  locationLabel: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  bookmarkButton: {
    alignItems: "center",
    borderRadius: radii.pill,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  mainButton: {
    alignSelf: "stretch",
    justifyContent: "center",
    minHeight: 82,
    paddingTop: 10,
  },
  siteName: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 27,
  },
  profileNote: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 5,
  },
  cardFooter: {
    alignItems: "center",
    borderTopColor: colors.stone,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 8,
    minHeight: 47,
    paddingTop: 5,
  },
  profileLink: {
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
    minHeight: 40,
    paddingRight: 8,
  },
  profileLinkText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: "700",
  },
  imageLink: {
    alignItems: "center",
    flexDirection: "row",
    gap: 5,
    minHeight: 40,
    paddingLeft: 8,
  },
  imageLinkText: {
    color: colors.muted,
    fontSize: 10,
    textDecorationLine: "underline",
  },
});
