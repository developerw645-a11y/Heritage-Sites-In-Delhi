import Ionicons from "@expo/vector-icons/Ionicons";

export type AppSection = {
  slug: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  status: "available" | "planned";
  setup: string;
};

export const appSections: readonly AppSection[] = [
  {
    slug: "home",
    title: "Home",
    description: "Start with a featured, source-backed Delhi heritage story.",
    icon: "home-outline",
    status: "available",
    setup: "Available now. No API key required.",
  },
  {
    slug: "explore",
    title: "Explore",
    description: "Search and filter the 40-place curated Delhi collection.",
    icon: "compass-outline",
    status: "available",
    setup: "Available now. No API key required.",
  },
  {
    slug: "map",
    title: "Heritage Map",
    description: "Explore mapped destinations, ask for nearby distances, and open real routes.",
    icon: "map-outline",
    status: "available",
    setup:
      "All 40 places have sourced representative coordinates, with nearby pins clustering at low zoom. Directions open in Google Maps; route estimates are not fabricated.",
  },
  {
    slug: "timeline",
    title: "Historical Timeline",
    description: "Browse Delhi's eras, events, and monument histories.",
    icon: "time-outline",
    status: "available",
    setup:
      "Available now with source-linked local records, period/dynasty filters, search, dynasty explorer and direct monument-profile links.",
  },
  {
    slug: "then-vs-now",
    title: "Then vs Now",
    description: "Compare documented historical and present-day views.",
    icon: "images-outline",
    status: "available",
    setup:
      "Available now with all 40 destination records and three comparison modes. Published images require verified archival sources and reuse permissions; missing evidence remains explicitly labeled.",
  },
  {
    slug: "ai-guide",
    title: "AI Heritage Guide",
    description: "Ask questions about Delhi heritage using the curated site records.",
    icon: "chatbubbles-outline",
    status: "available",
    setup:
      "Available now. Answers use the curated heritage profiles and list source names; the Google AI Studio key stays on the Supabase server.",
  },
  {
    slug: "games",
    title: "Games and Challenges",
    description: "Learn through quizzes, clues, and architecture challenges.",
    icon: "game-controller-outline",
    status: "available",
    setup:
      "Available now: five source-backed, 20-question heritage quiz parts. No account or sign-in required.",
  },
  {
    slug: "planner",
    title: "Smart Trip Planner",
    description: "Build a visit plan using verified route and travel data.",
    icon: "navigate-outline",
    status: "planned",
    setup:
      "Requires a routing provider for real distances and directions; keys and provider choice are not configured.",
  },
] as const;

export const appSectionBySlug = new Map(
  appSections.map((section) => [section.slug, section] as const),
);
