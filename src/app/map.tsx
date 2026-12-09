import Ionicons from "@expo/vector-icons/Ionicons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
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
import { MobileNavigation, SiteHeader } from "@/components/site-header";
import type { MappableHeritageLocation } from "@/features/map/map-canvas-types";
import MapCanvas from "@/features/map/map-canvas";
import { getHeritageMapImage } from "@/features/map/map-images";
import {
  clusterMapLocations,
  distanceInKilometres,
  hasMapCoordinates,
  heritageMapLocations,
} from "@/features/map/locations";
import { heritageSiteBySlug } from "@/features/heritage/sites";
import {
  breakpoints,
  colors,
  radii,
  spacing,
  typography,
  typeScale,
} from "@/theme/tokens";

type RouteMode = "walking" | "driving" | "transit";
type LocationPermissionState = "not-requested" | "requesting" | "granted" | "denied" | "error";
type CurrentLocation = { latitude: number; longitude: number };

const routeModes: { value: RouteMode; label: string }[] = [
  { value: "walking", label: "Walking" },
  { value: "driving", label: "Driving" },
  { value: "transit", label: "Transit" },
];

const suppliedMontageOrder = [
  "qutub-minar",
  "red-fort",
  "humayun-s-tomb",
  "purana-qila",
  "jantar-mantar",
  "safdarjung-s-tomb",
  "lodhi-garden",
  "tughlaqabad-fort",
  "hauz-khas-complex",
  "feroz-shah-kotla",
  "agrasen-ki-baoli",
  "rashtrapati-bhavan",
  "hazrat-nizamuddin-dargah",
];
const suppliedMontagePosition = new Map(
  suppliedMontageOrder.map((slug, index) => [slug, index]),
);

export default function HeritageMapScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= breakpoints.navigation;
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All types");
  const [selectedPeriod, setSelectedPeriod] = useState("All periods");
  const [unescoOnly, setUnescoOnly] = useState(false);
  const [selectedSite, setSelectedSite] = useState<MappableHeritageLocation | null>(null);
  const [routeSlugs, setRouteSlugs] = useState<string[]>([]);
  const [routeMode, setRouteMode] = useState<RouteMode>("walking");
  const [locationPermission, setLocationPermission] =
    useState<LocationPermissionState>("not-requested");
  const [currentLocation, setCurrentLocation] = useState<CurrentLocation | null>(null);
  const [externalActionError, setExternalActionError] = useState<string | null>(null);

  const mapPlaces = useMemo(
    () =>
      heritageMapLocations.flatMap((location) => {
        const site = heritageSiteBySlug.get(location.slug);
        return site ? [{ ...location, type: site.type }] : [];
      }),
    [],
  );
  const typeOptions = useMemo(
    () => ["All types", ...new Set(mapPlaces.map((place) => place.type))],
    [mapPlaces],
  );
  const periodOptions = useMemo(
    () => [
      "All periods",
      ...new Set(
        mapPlaces.flatMap((place) => (place.period ? [place.period] : [])),
      ),
      "Period not verified",
    ],
    [mapPlaces],
  );

  const filteredPlaces = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return mapPlaces.filter((place) => {
      const matchesSearch =
        !normalizedQuery ||
        `${place.name} ${place.type}`.toLocaleLowerCase().includes(normalizedQuery);
      const matchesType = selectedType === "All types" || place.type === selectedType;
      const matchesPeriod =
        selectedPeriod === "All periods" ||
        (selectedPeriod === "Period not verified"
          ? place.period === null
          : place.period === selectedPeriod);
      const matchesUnesco = !unescoOnly || place.unescoListed === true;
      return matchesSearch && matchesType && matchesPeriod && matchesUnesco;
    });
  }, [mapPlaces, query, selectedType, selectedPeriod, unescoOnly]);

  const mappablePlaces = useMemo(
    () =>
      filteredPlaces.flatMap((place) =>
        hasMapCoordinates(place) ? [place] : [],
      ),
    [filteredPlaces],
  );
  const unmappedPlaces = useMemo(
    () => filteredPlaces.filter((place) => !hasMapCoordinates(place)),
    [filteredPlaces],
  );
  const galleryPlaces = useMemo(
    () =>
      [...filteredPlaces].sort(
        (left, right) =>
          (suppliedMontagePosition.get(left.slug) ?? Number.MAX_SAFE_INTEGER) -
          (suppliedMontagePosition.get(right.slug) ?? Number.MAX_SAFE_INTEGER),
      ),
    [filteredPlaces],
  );
  const pendingPlaces = useMemo(
    () =>
      [...unmappedPlaces].sort(
        (left, right) =>
          (suppliedMontagePosition.get(left.slug) ?? Number.MAX_SAFE_INTEGER) -
          (suppliedMontagePosition.get(right.slug) ?? Number.MAX_SAFE_INTEGER),
      ),
    [unmappedPlaces],
  );
  const nearbyPlaces = useMemo(() => {
    if (!currentLocation) return [];
    return heritageMapLocations
      .filter(hasMapCoordinates)
      .map((place) => ({
        place,
        distance: distanceInKilometres(currentLocation, place),
      }))
      .sort((left, right) => left.distance - right.distance)
      .slice(0, 5);
  }, [currentLocation]);
  const routePlaces = routeSlugs.flatMap((slug) => {
    const place = heritageMapLocations.find((item) => item.slug === slug);
    return place && hasMapCoordinates(place) ? [place] : [];
  });
  const selectedImage = selectedSite
    ? getHeritageMapImage(selectedSite.slug)
    : null;

  async function requestCurrentLocation() {
    setLocationPermission("requesting");
    setExternalActionError(null);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        setLocationPermission("denied");
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCurrentLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setLocationPermission("granted");
    } catch {
      setLocationPermission("error");
    }
  }

  async function openExternalUrl(url: string, errorMessage: string) {
    setExternalActionError(null);
    try {
      await Linking.openURL(url);
    } catch {
      setExternalActionError(errorMessage);
    }
  }

  function addToRoute(location: MappableHeritageLocation) {
    setRouteSlugs((current) =>
      current.includes(location.slug) ? current : [...current, location.slug],
    );
  }

  function openDirections() {
    if (routePlaces.length === 0 && !selectedSite) return;
    const stops = routePlaces.length > 0 ? routePlaces : [selectedSite!];
    const params = new URLSearchParams({ api: "1", travelmode: routeMode });
    if (stops.length > 1) {
      params.set(
        "origin",
        `${stops[0].latitude},${stops[0].longitude}`,
      );
      params.set(
        "destination",
        `${stops[stops.length - 1].latitude},${stops[stops.length - 1].longitude}`,
      );
      if (stops.length > 2) {
        params.set(
          "waypoints",
          stops
            .slice(1, -1)
            .map((stop) => `${stop.latitude},${stop.longitude}`)
            .join("|"),
        );
      }
    } else {
      if (currentLocation) {
        params.set(
          "origin",
          `${currentLocation.latitude},${currentLocation.longitude}`,
        );
      }
      params.set(
        "destination",
        `${stops[0].latitude},${stops[0].longitude}`,
      );
    }
    void openExternalUrl(
      `https://www.google.com/maps/dir/?${params.toString()}`,
      "Directions could not be opened. Check your connection and try again.",
    );
  }

  const mapCountLabel = `${mappablePlaces.length} of ${mapPlaces.length} destinations have sourced map coordinates`;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <SiteHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.eyebrow}>DELHI · OPENSTREETMAP</Text>
          <Text style={styles.title}>Heritage map</Text>
          <Text style={styles.description}>
            Search the curated destinations, select map pins, and build a route
            that opens in Google Maps. Straight-line proximity is shown only
            after you choose to share your location.
          </Text>

          <View style={[styles.layout, isWide && styles.layoutWide]}>
            <View style={styles.mapColumn}>
              <View style={styles.searchBox}>
                <Ionicons color={colors.forest} name="search-outline" size={19} />
                <TextInput
                  accessibilityLabel="Search curated heritage map locations"
                  autoCapitalize="none"
                  onChangeText={setQuery}
                  placeholder="Search a monument"
                  placeholderTextColor={colors.muted}
                  returnKeyType="search"
                  style={styles.searchInput}
                  value={query}
                />
                {query.length > 0 && (
                  <Pressable
                    accessibilityLabel="Clear map search"
                    accessibilityRole="button"
                    onPress={() => setQuery("")}
                    style={styles.clearButton}
                  >
                    <Ionicons color={colors.muted} name="close-circle" size={18} />
                  </Pressable>
                )}
              </View>

              <Text style={styles.filterHeading}>FILTER MAP DESTINATIONS</Text>
              <ScrollView
                horizontal
                contentContainerStyle={styles.filterRow}
                showsHorizontalScrollIndicator={false}
              >
                {typeOptions.map((type) => (
                  <FilterChip
                    active={selectedType === type}
                    key={type}
                    label={type}
                    onPress={() => setSelectedType(type)}
                  />
                ))}
              </ScrollView>

              <ScrollView
                horizontal
                contentContainerStyle={styles.filterRow}
                showsHorizontalScrollIndicator={false}
              >
                {periodOptions.map((period) => (
                  <FilterChip
                    active={selectedPeriod === period}
                    key={period}
                    label={period}
                    onPress={() => setSelectedPeriod(period)}
                  />
                ))}
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: unescoOnly }}
                  onPress={() => setUnescoOnly((current) => !current)}
                  style={[styles.filterChip, unescoOnly && styles.filterChipActive]}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      unescoOnly && styles.filterChipTextActive,
                    ]}
                  >
                    UNESCO documented
                  </Text>
                </Pressable>
              </ScrollView>

              <View style={styles.mapFrame}>
                <MapCanvas
                  locations={mappablePlaces}
                  onSelect={setSelectedSite}
                  selectedSlug={selectedSite?.slug}
                />
              </View>
              <View style={styles.mapAttribution}>
                <Ionicons color={colors.forest} name="map-outline" size={15} />
                <Text style={styles.attributionText}>
                  {mapCountLabel}. Map data © OpenStreetMap contributors.
                </Text>
              </View>
              <Text style={styles.mapNotice}>
                Pins use representative coordinates from the linked Wikidata
                entry, not a verified entrance. Nearby sites may share a
                clustered marker until you zoom in. Map tiles © OpenStreetMap
                contributors.
              </Text>
              <View style={styles.galleryCard}>
                <Text style={styles.cardEyebrow}>EXPLORE THE PLACES</Text>
                <Text style={styles.cardDescription}>
                  Where no map crop is available, the site's supplied profile
                  image is shown. Image source and site attribution have not
                  been independently verified.
                </Text>
                <ScrollView
                  contentContainerStyle={styles.galleryList}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                >
                  {galleryPlaces.map((place) => {
                    const image = getHeritageMapImage(place.slug);
                    const hasCoordinates = hasMapCoordinates(place);
                    const imageContent = (
                      <>
                        {image ? (
                          <Image
                            accessibilityLabel={image.alt}
                            resizeMode="cover"
                            source={image.source}
                            style={styles.galleryImage}
                          />
                        ) : (
                          <View style={styles.galleryImagePlaceholder}>
                            <Ionicons
                              color={colors.muted}
                              name="image-outline"
                              size={22}
                            />
                            <Text style={styles.placeholderLabel}>
                              No supplied image
                            </Text>
                          </View>
                        )}
                        <Text numberOfLines={2} style={styles.galleryName}>
                          {place.name}
                        </Text>
                        {!hasCoordinates && (
                          <Text style={styles.galleryStatus}>
                            No sourced map coordinates
                          </Text>
                        )}
                      </>
                    );

                    return (
                      hasCoordinates ? (
                        <Pressable
                          accessibilityHint="Select this place and show its map details"
                          accessibilityLabel={`Show ${place.name} on the map`}
                          accessibilityRole="button"
                          key={place.slug}
                          onPress={() => setSelectedSite(place)}
                          style={styles.galleryItem}
                        >
                          {imageContent}
                        </Pressable>
                      ) : (
                        <View key={place.slug} style={styles.galleryItem}>
                          {imageContent}
                        </View>
                      )
                    );
                  })}
                </ScrollView>
              </View>
            </View>

            <View style={[styles.sideColumn, isWide && styles.sideColumnWide]}>
              <View style={styles.locationCard}>
                <View style={styles.locationHeader}>
                  <View style={styles.locationIcon}>
                    <Ionicons color={colors.forest} name="navigate-outline" size={18} />
                  </View>
                  <View style={styles.locationCopy}>
                    <Text style={styles.cardTitle}>Nearby heritage</Text>
                    <Text style={styles.cardDescription}>
                      Location is optional and requested only when you tap below.
                    </Text>
                  </View>
                </View>
                <Pressable
                  accessibilityRole="button"
                  disabled={locationPermission === "requesting"}
                  onPress={() => void requestCurrentLocation()}
                  style={[
                    styles.locationButton,
                    locationPermission === "requesting" && styles.disabledButton,
                  ]}
                >
                  <Ionicons
                    color={colors.parchment}
                    name="locate-outline"
                    size={17}
                  />
                  <Text style={styles.primaryButtonText}>
                    {locationPermission === "requesting"
                      ? "Requesting location…"
                      : locationPermission === "granted"
                        ? "Refresh my location"
                        : "Find nearby places"}
                  </Text>
                </Pressable>
                {locationPermission === "denied" && (
                  <Text accessibilityLiveRegion="polite" style={styles.inlineNotice}>
                    Location permission was not granted. The map still works without it.
                  </Text>
                )}
                {locationPermission === "error" && (
                  <Text accessibilityLiveRegion="polite" style={styles.inlineNotice}>
                    Location could not be read. Check your device permission and try again.
                  </Text>
                )}
                {nearbyPlaces.length > 0 && (
                  <View style={styles.nearbyList}>
                    {nearbyPlaces.map(({ place, distance }) => (
                      <Pressable
                        accessibilityRole="button"
                        key={place.slug}
                        onPress={() => setSelectedSite(place)}
                        style={styles.nearbyRow}
                      >
                        <Text style={styles.nearbyName}>{place.name}</Text>
                        <Text style={styles.distanceText}>
                          {distance.toFixed(1)} km direct
                        </Text>
                      </Pressable>
                    ))}
                    <Text style={styles.finePrint}>
                      Direct, great-circle distances—not walking or driving distances.
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.detailsCard}>
                <Text style={styles.cardEyebrow}>LANDMARK DETAILS</Text>
                {selectedSite ? (
                  <>
                    {selectedImage ? (
                      <Image
                        accessibilityLabel={selectedImage.alt}
                        resizeMode="cover"
                        source={selectedImage.source}
                        style={styles.selectedImage}
                      />
                    ) : (
                      <View style={styles.selectedImagePlaceholder}>
                        <Ionicons
                          color={colors.muted}
                          name="image-outline"
                          size={25}
                        />
                        <Text style={styles.placeholderLabel}>
                          No image for this place was included in the supplied
                          montage.
                        </Text>
                      </View>
                    )}
                    <Text style={styles.imageDisclaimer}>
                      {selectedImage?.sourceNote ??
                        "No image was supplied for this place."}
                    </Text>
                    <Text style={styles.cardTitle}>{selectedSite.name}</Text>
                    <Text style={styles.cardDescription}>
                      {heritageSiteBySlug.get(selectedSite.slug)?.type ?? "Heritage site"}
                      {selectedSite.period ? ` · ${selectedSite.period}` : ""}
                    </Text>
                    <View style={styles.detailActions}>
                      <Pressable
                        accessibilityRole="button"
                        onPress={() =>
                          router.push({
                            pathname: "/heritage/[slug]",
                            params: { slug: selectedSite.slug },
                          })
                        }
                        style={styles.secondaryButton}
                      >
                        <Text style={styles.secondaryButtonText}>Open profile</Text>
                      </Pressable>
                      <Pressable
                        accessibilityRole="link"
                        onPress={() => {
                          if (selectedSite.coordinateSourceUrl) {
                            void openExternalUrl(
                              selectedSite.coordinateSourceUrl,
                              "The Wikidata coordinate source could not be opened.",
                            );
                          }
                        }}
                        style={styles.sourceLink}
                      >
                        <Text style={styles.sourceLinkText}>Wikidata coordinate source</Text>
                        <Ionicons color={colors.forest} name="open-outline" size={13} />
                      </Pressable>
                    </View>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: routeSlugs.includes(selectedSite.slug),
                      }}
                      onPress={() => addToRoute(selectedSite)}
                      style={styles.addRouteButton}
                    >
                      <Ionicons
                        color={colors.forest}
                        name={
                          routeSlugs.includes(selectedSite.slug)
                            ? "checkmark-circle-outline"
                            : "add-circle-outline"
                        }
                        size={17}
                      />
                      <Text style={styles.addRouteText}>
                        {routeSlugs.includes(selectedSite.slug)
                          ? "Added to route"
                          : "Add to route"}
                      </Text>
                    </Pressable>
                  </>
                ) : (
                  <Text style={styles.cardDescription}>
                    Select a map pin to view the place and add it to your route.
                  </Text>
                )}
              </View>

              <View style={styles.routeCard}>
                <Text style={styles.cardEyebrow}>PLAN A ROUTE</Text>
                {routePlaces.length > 0 ? (
                  routePlaces.map((place, index) => (
                    <View key={place.slug} style={styles.routeStop}>
                      <Text style={styles.routeNumber}>{index + 1}</Text>
                      <Text style={styles.routeName}>{place.name}</Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Remove ${place.name} from route`}
                        onPress={() =>
                          setRouteSlugs((current) =>
                            current.filter((slug) => slug !== place.slug),
                          )
                        }
                        style={styles.removeStopButton}
                      >
                        <Ionicons color={colors.terracotta} name="close" size={16} />
                      </Pressable>
                    </View>
                  ))
                ) : (
                  <Text style={styles.cardDescription}>
                    Add one or more mapped destinations to create a route.
                  </Text>
                )}
                <ScrollView
                  horizontal
                  contentContainerStyle={styles.filterRow}
                  showsHorizontalScrollIndicator={false}
                >
                  {routeModes.map((mode) => (
                    <FilterChip
                      active={routeMode === mode.value}
                      key={mode.value}
                      label={mode.label}
                      onPress={() => setRouteMode(mode.value)}
                    />
                  ))}
                </ScrollView>
                <Pressable
                  accessibilityRole="link"
                  disabled={routePlaces.length === 0 && !selectedSite}
                  onPress={openDirections}
                  style={[
                    styles.locationButton,
                    routePlaces.length === 0 &&
                      !selectedSite &&
                      styles.disabledButton,
                  ]}
                >
                  <Ionicons color={colors.parchment} name="navigate" size={16} />
                  <Text style={styles.primaryButtonText}>Open real directions</Text>
                </Pressable>
                <Text style={styles.finePrint}>
                  Google Maps calculates the route and travel estimates. This app
                  does not invent distances or durations.
                </Text>
              </View>
            </View>
          </View>

          {externalActionError && (
            <Text accessibilityLiveRegion="polite" style={styles.errorNotice}>
              {externalActionError}
            </Text>
          )}

          {unmappedPlaces.length > 0 && (
            <View style={styles.pendingCard}>
              <Text style={styles.cardEyebrow}>COORDINATES NOT SOURCED</Text>
              <Text style={styles.pendingTitle}>
                {unmappedPlaces.length} {unmappedPlaces.length === 1 ? "place has" : "places have"} no map pin yet
              </Text>
              <Text style={styles.cardDescription}>
                We are withholding pins where the current map search did not
                return a clear match. This avoids placing a monument at a nearby
                landmark by mistake.
              </Text>
              <View style={styles.pendingList}>
                {pendingPlaces.map((place) => (
                  <Text key={place.slug} style={styles.pendingName}>
                    · {place.name}
                  </Text>
                ))}
              </View>
            </View>
          )}

          <View style={styles.dataNotice}>
            <Ionicons color={colors.forest} name="information-circle-outline" size={18} />
            <Text style={styles.dataNoticeText}>
              Historical period and UNESCO filters show only documented values.
              Dynasty filtering is withheld until sourced data is available.
              Search covers this curated collection; arbitrary address geocoding
              is not enabled. OSM map data is © OpenStreetMap contributors
              (ODbL); production-scale tile use requires a compliant tile host.
            </Text>
          </View>
        </View>
      </ScrollView>
      <MobileNavigation />
    </SafeAreaView>
  );
}

function FilterChip({
  active,
  label,
  onPress,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.filterChip, active && styles.filterChipActive]}
    >
      <Text
        style={[styles.filterChipText, active && styles.filterChipTextActive]}
      >
        {label}
      </Text>
    </Pressable>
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
    maxWidth: 1320,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    width: "100%",
  },
  eyebrow: {
    color: colors.terracotta,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
  },
  title: {
    color: colors.forest,
    fontFamily: typography.display,
    fontSize: typeScale.title,
    fontWeight: "700",
    marginTop: 6,
  },
  description: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 8,
    maxWidth: 760,
  },
  layout: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  layoutWide: {
    alignItems: "flex-start",
    flexDirection: "row",
  },
  mapColumn: {
    flex: 1,
    minWidth: 0,
  },
  sideColumn: {
    gap: spacing.md,
  },
  sideColumnWide: {
    width: 350,
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: 9,
    minHeight: 50,
    paddingHorizontal: 13,
  },
  searchInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    minHeight: 48,
    paddingVertical: 8,
  },
  clearButton: {
    alignItems: "center",
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  filterHeading: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginTop: 16,
  },
  filterRow: {
    alignItems: "center",
    gap: 7,
    paddingBottom: 8,
    paddingTop: 8,
  },
  filterChip: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 36,
    paddingHorizontal: 12,
  },
  filterChipActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  filterChipText: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: "600",
  },
  filterChipTextActive: {
    color: colors.parchment,
  },
  mapFrame: {
    backgroundColor: colors.stone,
    borderRadius: radii.lg,
    height: 560,
    marginTop: 4,
    overflow: "hidden",
    width: "100%",
  },
  mapAttribution: {
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
    marginTop: 8,
  },
  attributionText: {
    color: colors.forest,
    flex: 1,
    fontSize: 10,
    fontWeight: "600",
  },
  mapNotice: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  locationCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: 16,
  },
  galleryCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: 14,
  },
  galleryList: {
    gap: 10,
    paddingTop: 12,
  },
  galleryItem: {
    backgroundColor: colors.parchment,
    borderColor: colors.stone,
    borderRadius: radii.md,
    borderWidth: 1,
    overflow: "hidden",
    padding: 6,
    width: 126,
  },
  galleryImage: {
    backgroundColor: colors.stone,
    borderRadius: radii.sm,
    height: 76,
    width: "100%",
  },
  galleryImagePlaceholder: {
    alignItems: "center",
    backgroundColor: colors.stone,
    borderRadius: radii.sm,
    height: 76,
    justifyContent: "center",
    paddingHorizontal: 5,
    width: "100%",
  },
  galleryName: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 14,
    marginTop: 6,
    minHeight: 28,
  },
  galleryStatus: {
    color: colors.terracotta,
    fontSize: 8,
    fontWeight: "700",
    lineHeight: 11,
    marginTop: 3,
  },
  selectedImage: {
    backgroundColor: colors.stone,
    borderRadius: radii.md,
    height: 180,
    marginBottom: 8,
    width: "100%",
  },
  selectedImagePlaceholder: {
    alignItems: "center",
    backgroundColor: colors.stone,
    borderRadius: radii.md,
    height: 120,
    justifyContent: "center",
    marginBottom: 8,
    padding: 12,
  },
  placeholderLabel: {
    color: colors.muted,
    fontSize: 9,
    lineHeight: 13,
    marginTop: 4,
    textAlign: "center",
  },
  imageDisclaimer: {
    color: colors.muted,
    fontSize: 9,
    lineHeight: 14,
    marginBottom: 10,
  },
  locationHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 11,
  },
  locationIcon: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.sm,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  locationCopy: {
    flex: 1,
  },
  cardTitle: {
    color: colors.forest,
    fontFamily: typography.displaySemibold,
    fontSize: 18,
    fontWeight: "700",
  },
  cardDescription: {
    color: colors.ink,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
  locationButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: radii.pill,
    flexDirection: "row",
    gap: 7,
    justifyContent: "center",
    marginTop: 13,
    minHeight: 44,
    paddingHorizontal: 13,
  },
  disabledButton: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: colors.parchment,
    fontSize: 11,
    fontWeight: "700",
  },
  inlineNotice: {
    color: colors.terracotta,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 10,
  },
  nearbyList: {
    borderTopColor: colors.stone,
    borderTopWidth: 1,
    marginTop: 13,
    paddingTop: 6,
  },
  nearbyRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 40,
  },
  nearbyName: {
    color: colors.ink,
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
    paddingRight: 8,
  },
  distanceText: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: "700",
  },
  finePrint: {
    color: colors.muted,
    fontSize: 9,
    lineHeight: 14,
    marginTop: 7,
  },
  detailsCard: {
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    padding: 16,
  },
  cardEyebrow: {
    color: colors.terracotta,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 9,
  },
  detailActions: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12,
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 40,
    paddingHorizontal: 13,
  },
  secondaryButtonText: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: "700",
  },
  sourceLink: {
    alignItems: "center",
    flexDirection: "row",
    gap: 5,
    minHeight: 40,
    paddingHorizontal: 4,
  },
  sourceLinkText: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  addRouteButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
    minHeight: 42,
  },
  addRouteText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: "700",
  },
  routeCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: 16,
  },
  routeStop: {
    alignItems: "center",
    flexDirection: "row",
    gap: 9,
    minHeight: 38,
  },
  routeNumber: {
    alignItems: "center",
    backgroundColor: colors.forestTint,
    borderRadius: radii.pill,
    color: colors.forest,
    fontSize: 10,
    fontWeight: "800",
    overflow: "hidden",
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  routeName: {
    color: colors.ink,
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
  },
  removeStopButton: {
    alignItems: "center",
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  pendingCard: {
    backgroundColor: colors.white,
    borderColor: colors.stone,
    borderRadius: radii.lg,
    borderWidth: 1,
    marginTop: spacing.lg,
    padding: 18,
  },
  pendingTitle: {
    color: colors.forest,
    fontFamily: typography.displaySemibold,
    fontSize: 19,
    fontWeight: "700",
  },
  pendingList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 9,
  },
  pendingName: {
    backgroundColor: colors.parchment,
    borderRadius: radii.sm,
    color: colors.ink,
    fontSize: 10,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  dataNotice: {
    alignItems: "flex-start",
    backgroundColor: colors.forestTint,
    borderRadius: radii.lg,
    flexDirection: "row",
    gap: 9,
    marginTop: spacing.md,
    padding: 14,
  },
  dataNoticeText: {
    color: colors.ink,
    flex: 1,
    fontSize: 10,
    lineHeight: 17,
  },
  errorNotice: {
    color: colors.terracotta,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },
});
