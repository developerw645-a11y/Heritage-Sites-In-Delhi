import { useState } from "react";
import L from "leaflet";
import { Pressable, View } from "react-native";
import { AppText as Text } from "@/components/app-text";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { MapCanvasProps } from "@/features/map/map-canvas-types";
import type { MappableHeritageLocation } from "@/features/map/map-canvas-types";
import { clusterMapLocations } from "@/features/map/locations";

function iconForCount(count: number, selected: boolean) {
  const diameter = count > 1 ? 40 : 34;
  const label = count > 1 ? String(count) : "•";
  const border = selected ? "#D5B46A" : "#F7F3E9";
  const ariaLabel = count > 1 ? `${count} clustered places` : "Heritage location";

  return L.divIcon({
    className: "",
    html: `<span role="img" aria-label="${ariaLabel}" style="display:flex;align-items:center;justify-content:center;width:${diameter}px;height:${diameter}px;border:3px solid ${border};border-radius:50%;background:#183D35;color:#F7F3E9;font:700 14px Inter,Arial,sans-serif;box-shadow:0 2px 8px #0005">${label}</span>`,
    iconAnchor: [diameter / 2, diameter / 2],
    iconSize: [diameter, diameter],
  });
}

function ZoomListener({ onZoom }: { onZoom: (zoom: number) => void }) {
  useMapEvents({
    zoomend: (event) => onZoom(event.target.getZoom()),
  });
  return null;
}

function TileErrorListener({ onError }: { onError: () => void }) {
  useMapEvents({
    tileerror: onError,
  });
  return null;
}

function ClusterMarker({
  center,
  locations,
  onSelect,
  selectedSlug,
}: {
  center: [number, number];
  locations: readonly MappableHeritageLocation[];
  onSelect: MapCanvasProps["onSelect"];
  selectedSlug?: string;
}) {
  const map = useMap();
  const cluster = locations.length > 1;
  const location = locations[0];

  return (
    <Marker
      alt={cluster ? `${locations.length} clustered heritage sites` : location.name}
      eventHandlers={{
        click: () => {
          if (cluster) {
            map.setView(center, Math.min(map.getZoom() + 2, 18));
          } else {
            onSelect(location);
          }
        },
      }}
      icon={iconForCount(locations.length, location.slug === selectedSlug)}
      position={center}
      title={cluster ? `${locations.length} clustered places` : location.name}
    />
  );
}

export default function MapCanvas({
  locations,
  onSelect,
  selectedSlug,
}: MapCanvasProps) {
  const [zoom, setZoom] = useState(11);
  const [mapVersion, setMapVersion] = useState(0);
  const [tileError, setTileError] = useState(false);
  const groups = clusterMapLocations(locations, 360 / 2 ** zoom);

  return (
    <View style={{ flex: 1, position: "relative" }}>
      <MapContainer
        center={[28.6139, 77.209]}
        className="delhi-heritage-map"
        key={mapVersion}
        maxZoom={19}
        minZoom={9}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
        zoom={11}
        zoomControl
      >
        <ZoomListener onZoom={setZoom} />
        <TileErrorListener onError={() => setTileError(true)} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
          maxZoom={19}
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {groups.map((group) => (
          <ClusterMarker
            center={[group.latitude, group.longitude]}
            key={group.locations.map((location) => location.slug).join(":")}
            locations={group.locations}
            onSelect={onSelect}
            selectedSlug={selectedSlug}
          />
        ))}
      </MapContainer>
      {tileError && (
        <View
          accessibilityLiveRegion="polite"
          style={{
            alignItems: "center",
            backgroundColor: "#F7F3E9",
            borderRadius: 12,
            left: 16,
            padding: 14,
            position: "absolute",
            right: 16,
            top: 16,
          }}
        >
          <Text style={{ color: "#242824", fontSize: 12, textAlign: "center" }}>
            Map tiles could not be loaded. Check your internet connection.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setTileError(false);
              setMapVersion((current) => current + 1);
            }}
            style={{
              alignItems: "center",
              backgroundColor: "#183D35",
              borderRadius: 20,
              justifyContent: "center",
              marginTop: 9,
              minHeight: 40,
              paddingHorizontal: 15,
            }}
          >
            <Text style={{ color: "#F7F3E9", fontSize: 11, fontWeight: "700" }}>
              Reload map tiles
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
