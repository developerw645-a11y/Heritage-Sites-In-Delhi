import type { HeritageMapLocation } from "@/features/map/locations";

export type MappableHeritageLocation = HeritageMapLocation & {
  latitude: number;
  longitude: number;
  coordinateSourceUrl: string;
};

export type MapCanvasProps = {
  locations: readonly MappableHeritageLocation[];
  onSelect: (location: MappableHeritageLocation) => void;
  selectedSlug?: string;
};
