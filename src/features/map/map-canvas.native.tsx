import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";
import { AppText as Text } from "@/components/app-text";
import type { MapCanvasProps } from "@/features/map/map-canvas-types";
import { colors } from "@/theme/tokens";

const initialCenter = { latitude: 28.6139, longitude: 77.209 };

function createMapHtml(locations: MapCanvasProps["locations"], selectedSlug?: string) {
  const serializedLocations = JSON.stringify(
    locations.map(({ latitude, longitude, name, slug }) => ({
      latitude,
      longitude,
      name,
      slug,
    })),
  ).replace(/</g, "\\u003c");
  const serializedSelectedSlug = JSON.stringify(selectedSlug ?? null);

  return `<!doctype html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
  <style>
    html, body, #map { height: 100%; width: 100%; margin: 0; background: #eae5d8; }
    .leaflet-div-icon { background: transparent; border: 0; }
  </style>
</head>
<body>
  <div id="map" role="application" aria-label="Interactive map of Delhi heritage sites"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
    onerror="window.ReactNativeWebView.postMessage(JSON.stringify({type:'error',message:'The map library could not be loaded. Check your internet connection.'}))"></script>
  <script>
    if (!window.L) {
      window.ReactNativeWebView.postMessage(JSON.stringify({type:'error',message:'The map library could not be loaded. Check your internet connection.'}));
    } else {
      const locations = ${serializedLocations};
      const map = L.map('map', { zoomControl: true }).setView(
        [${initialCenter.latitude}, ${initialCenter.longitude}], 11
      );
      const markers = L.layerGroup().addTo(map);
      let selectedSlug = ${serializedSelectedSlug};
      let tileErrorSent = false;
      const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      }).addTo(map);
      tiles.on('tileerror', function() {
        if (!tileErrorSent) {
          tileErrorSent = true;
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'error',
            message: 'Map tiles could not be loaded. Check your internet connection.'
          }));
        }
      });

      function iconFor(count, active) {
        const diameter = count > 1 ? 40 : 34;
        const label = count > 1 ? String(count) : '•';
        const background = active ? '#D5B46A' : '#183D35';
        const foreground = active ? '#183D35' : '#F7F3E9';
        const html = '<span role="img" aria-label="' +
          (count > 1 ? count + ' clustered heritage sites' : 'Heritage site') +
          '" style="display:flex;align-items:center;justify-content:center;width:' +
          diameter + 'px;height:' + diameter + 'px;border:3px solid #F7F3E9;' +
          'border-radius:50%;background:' + background + ';color:' + foreground +
          ';font:700 14px Arial,sans-serif;box-shadow:0 2px 8px #0005">' +
          label + '</span>';
        return L.divIcon({
          className: '',
          html,
          iconAnchor: [diameter / 2, diameter / 2],
          iconSize: [diameter, diameter]
        });
      }

      function renderMarkers() {
        markers.clearLayers();
        const cellSize = Math.max(0.002, (360 / Math.pow(2, map.getZoom())) / 12);
        const grouped = new Map();
        locations.forEach(function(location) {
          const latitudeScale = Math.cos(location.latitude * Math.PI / 180);
          const key = Math.floor(location.longitude * latitudeScale / cellSize) +
            ':' + Math.floor(location.latitude / cellSize);
          if (!grouped.has(key)) grouped.set(key, []);
          grouped.get(key).push(location);
        });

        grouped.forEach(function(group) {
          const center = [
            group.reduce(function(sum, item) { return sum + item.latitude; }, 0) / group.length,
            group.reduce(function(sum, item) { return sum + item.longitude; }, 0) / group.length
          ];
          const marker = L.marker(center, {
            icon: iconFor(group.length, group.some(function(item) { return item.slug === selectedSlug; })),
            title: group.length > 1 ? group.length + ' clustered heritage sites' : group[0].name
          });
          marker.on('click', function() {
            if (group.length > 1) {
              map.setView(center, Math.min(map.getZoom() + 2, 18));
            } else {
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'select',
                slug: group[0].slug
              }));
            }
          });
          markers.addLayer(marker);
        });
      }

      window.selectHeritageSite = function(slug) {
        selectedSlug = slug;
        const location = locations.find(function(item) { return item.slug === slug; });
        if (location) map.panTo([location.latitude, location.longitude]);
        renderMarkers();
      };
      map.on('zoomend', renderMarkers);
      renderMarkers();
    }
  </script>
</body>
</html>`;
}

export default function MapCanvas({
  locations,
  onSelect,
  selectedSlug,
}: MapCanvasProps) {
  const webViewRef = useRef<WebView<{}> | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const source = useMemo(
    () => ({ html: createMapHtml(locations) }),
    [locations],
  );

  const applySelectedSite = useCallback((slug: string) => {
    webViewRef.current?.injectJavaScript(
      `window.selectHeritageSite && window.selectHeritageSite(${JSON.stringify(slug)}); true;`,
    );
  }, []);

  useEffect(() => {
    if (!selectedSlug) return;
    applySelectedSite(selectedSlug);
  }, [applySelectedSite, selectedSlug]);

  function handleMessage(event: { nativeEvent: { data: string } }) {
    try {
      const message: unknown = JSON.parse(event.nativeEvent.data);
      if (!message || typeof message !== "object") {
        throw new Error("The map returned an invalid response.");
      }
      const mapMessage = message as { type?: unknown; slug?: unknown; message?: unknown };
      if (mapMessage.type === "select" && typeof mapMessage.slug === "string") {
        const location = locations.find((item) => item.slug === mapMessage.slug);
        if (location) onSelect(location);
      } else if (mapMessage.type === "error" && typeof mapMessage.message === "string") {
        setMapError(mapMessage.message);
      }
    } catch {
      setMapError("The map returned an unreadable response. Reload the map to try again.");
    }
  }

  return (
    <View style={styles.container}>
      <WebView<{}>
        javaScriptEnabled
        onError={() =>
          setMapError("The map could not be loaded. Check your internet connection and try again.")
        }
        onLoadEnd={() => {
          if (selectedSlug) applySelectedSite(selectedSlug);
        }}
        onHttpError={() =>
          setMapError("The map service could not be reached. Check your internet connection.")
        }
        onMessage={handleMessage}
        originWhitelist={["*"]}
        ref={webViewRef}
        source={source}
        style={styles.webView}
      />
      {mapError && (
        <View accessibilityLiveRegion="polite" style={styles.errorOverlay}>
          <Text style={styles.errorText}>{mapError}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setMapError(null);
              webViewRef.current?.reload();
            }}
            style={styles.retryButton}
          >
            <Text style={styles.retryText}>Reload map</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webView: {
    backgroundColor: colors.stone,
    flex: 1,
  },
  errorOverlay: {
    alignItems: "center",
    backgroundColor: colors.parchment,
    borderRadius: 12,
    left: 18,
    padding: 16,
    position: "absolute",
    right: 18,
    top: 18,
  },
  errorText: {
    color: colors.ink,
    fontSize: 13,
    textAlign: "center",
  },
  retryButton: {
    alignItems: "center",
    backgroundColor: colors.forest,
    borderRadius: 20,
    justifyContent: "center",
    marginTop: 10,
    minHeight: 40,
    paddingHorizontal: 16,
  },
  retryText: {
    color: colors.parchment,
    fontSize: 12,
    fontWeight: "700",
  },
});
