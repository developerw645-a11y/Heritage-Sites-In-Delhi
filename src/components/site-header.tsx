import Ionicons from "@expo/vector-icons/Ionicons";
import { usePathname, useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { breakpoints, colors, radii, spacing } from "@/theme/tokens";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const [query, setQuery] = useState("");
  const sectionsActive =
    pathname === "/sections" ||
    pathname === "/map" ||
    pathname === "/timeline" ||
    pathname === "/then-vs-now" ||
    pathname.startsWith("/section/");

  function openSearch() {
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      router.push({ pathname: "/explore", params: { q: trimmedQuery } });
      setQuery("");
    } else {
      router.push("/explore");
    }
  }

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Delhi Heritage Explorer home"
        onPress={() => router.push("/")}
        style={styles.brand}
      >
        <View style={styles.brandMark}>
          <View style={styles.brandMarkLine} />
        </View>
        <View>
          <Text style={styles.brandTitle}>DELHI</Text>
          <Text style={styles.brandSubtitle}>HERITAGE EXPLORER</Text>
        </View>
      </Pressable>
      <View style={styles.rightControls}>
        {width >= 1050 ? (
          <View style={styles.searchBox}>
            <Ionicons color={colors.forest} name="search-outline" size={17} />
            <TextInput
              accessibilityLabel="Search all heritage places"
              autoCapitalize="none"
              onChangeText={setQuery}
              onSubmitEditing={openSearch}
              placeholder="Search heritage"
              placeholderTextColor={colors.muted}
              returnKeyType="search"
              style={styles.searchInput}
              value={query}
            />
          </View>
        ) : (
          <Pressable
            accessibilityLabel="Search all heritage places"
            accessibilityRole="button"
            onPress={openSearch}
            style={styles.searchShortcut}
          >
            <Ionicons color={colors.forest} name="search-outline" size={19} />
          </Pressable>
        )}
        {isWide && (
          <View style={styles.navigation}>
          <NavButton
            active={pathname === "/"}
            icon="compass-outline"
            label="Home"
            onPress={() => router.push("/")}
          />
          <NavButton
            active={pathname === "/explore"}
            icon="search-outline"
            label="Explore"
            onPress={() => router.push("/explore")}
          />
          <NavButton
            active={pathname === "/map"}
            icon="map-outline"
            label="Heritage Map"
            onPress={() => router.push("/map")}
          />
          <NavButton
            active={pathname === "/then-vs-now" || pathname.startsWith("/then-vs-now/")}
            icon="images-outline"
            label="Then vs Now"
            onPress={() => router.push("/then-vs-now")}
          />
          <NavButton
            active={sectionsActive}
            icon="grid-outline"
            label="Sections"
            onPress={() => router.push("/sections")}
          />
          <NavButton
            active={pathname === "/saved"}
            icon="bookmark-outline"
            label="Saved"
            onPress={() => router.push("/saved")}
          />
          </View>
        )}
      </View>
    </View>
  );
}

export function MobileNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (width >= breakpoints.navigation) return null;

  return (
    <View
      style={[
        styles.mobileBar,
        { minHeight: 64 + insets.bottom, paddingBottom: insets.bottom },
      ]}
    >
      <MobileNavButton
        active={pathname === "/" || pathname.startsWith("/heritage")}
        icon="compass-outline"
        label="Home"
        onPress={() => router.push("/")}
      />
      <MobileNavButton
        active={pathname === "/explore"}
        icon="search-outline"
        label="Explore"
        onPress={() => router.push("/explore")}
      />
      <MobileNavButton
        active={pathname === "/then-vs-now" || pathname.startsWith("/then-vs-now/")}
        icon="images-outline"
        label="Then vs Now"
        onPress={() => router.push("/then-vs-now")}
      />
      <MobileNavButton
        active={pathname === "/map"}
        icon="map-outline"
        label="Heritage Map"
        onPress={() => router.push("/map")}
      />
      <MobileNavButton
        active={pathname === "/saved"}
        icon="bookmark-outline"
        label="Saved"
        onPress={() => router.push("/saved")}
      />
      <MobileNavButton
        active={
          pathname === "/sections" ||
          pathname === "/map" ||
          pathname === "/timeline" ||
          pathname.startsWith("/section/")
        }
        icon="grid-outline"
        label="Sections"
        onPress={() => router.push("/sections")}
      />
    </View>
  );
}

function NavButton({
  active,
  icon,
  label,
  onPress,
}: {
  active: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.navButton, active && styles.navButtonActive]}
    >
      <Ionicons
        color={active ? colors.forest : colors.muted}
        name={icon}
        size={17}
      />
      <Text style={[styles.navButtonText, active && styles.navButtonTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

function MobileNavButton({
  active,
  icon,
  label,
  onPress,
}: {
  active: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={styles.mobileNavButton}
    >
      <Ionicons
        color={active ? colors.forest : colors.muted}
        name={icon}
        size={20}
      />
      <Text style={[styles.mobileLabel, active && styles.mobileLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    maxWidth: 1180,
    minHeight: 76,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  brand: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    minHeight: 48,
  },
  brandMark: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.sm,
    height: 38,
    justifyContent: "flex-end",
    overflow: "hidden",
    paddingBottom: 8,
    width: 38,
  },
  brandMarkLine: {
    backgroundColor: colors.gold,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    height: 19,
    width: 12,
  },
  brandTitle: {
    color: colors.forest,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 2.3,
  },
  brandSubtitle: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.65,
    marginTop: 2,
  },
  navigation: {
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },
  rightControls: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    height: 42,
    maxWidth: 220,
    paddingHorizontal: 13,
  },
  searchInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
    minWidth: 0,
    paddingVertical: 8,
  },
  searchShortcut: {
    alignItems: "center",
    borderRadius: radii.pill,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  navButton: {
    alignItems: "center",
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    minHeight: 44,
    minWidth: 94,
    paddingHorizontal: 16,
  },
  navButtonActive: {
    backgroundColor: colors.forestTint,
  },
  navButtonText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "600",
  },
  navButtonTextActive: {
    color: colors.forest,
  },
  mobileBar: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: colors.parchment,
    borderColor: colors.stone,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-around",
    maxWidth: 600,
    minHeight: 64,
    paddingHorizontal: 28,
    width: "100%",
  },
  mobileNavButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    minWidth: 80,
  },
  mobileLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "500",
    marginTop: 1,
  },
  mobileLabelActive: {
    color: colors.forest,
    fontWeight: "700",
  },
});
