# Development roadmap

This file describes verified implementation status. A navigation link or schema proposal is not the same as a completed feature.

## Phase 1 — Cross-platform foundation and first profile

**Status: implemented**

- Expo SDK 58, strict TypeScript, React Native Web, and file-based Expo Router are configured.
- Shared responsive visual tokens, fonts, navigation, and accessible search controls are in place.
- The home screen links into a curated Delhi heritage directory; Explore supports name/type search, type filtering, A–Z sorting, and profile navigation.
- The directory contains exactly 40 catalog entries. The supplied historical summaries, periods, patrons and memorial details are available through generic profile routes.
- Wikimedia Commons search links are provided, but no search result is treated as an image licence. Only the two attributed Qutb Minar images are bundled.
- Saved state is still in memory and resets with the app session.
- Web and Android JavaScript exports and TypeScript checks passed for the previous milestone. Native Android-device/emulator testing is unverified.

## Phase 2 — Content schema, sources, and accounts

**Status: schema proposal added; not deployed**

- `supabase/migrations/20260702000100_heritage_schema.sql` defines the requested domain tables, indexes, policies, storage buckets, and a published-site view.
- The migration seeds only the 22 requested destination names as drafts; it does not invent or seed histories, coordinates, images, licences, hours, tickets, or routes.
- The migration has not been applied to Supabase, run through a PostgreSQL parser, or security-tested. Review it in a disposable project first.
- There is no Supabase SDK, sign-in flow, cloud sync, or persistent bookmark state in the Expo client.
- Full source-backed dossiers, visitor details, and verified metadata for the remaining sites are outstanding.

## Phase 3 — Heritage discovery experiences

**Status: map milestone implemented; other experiences remain partial**

- The interactive map uses Leaflet/React Leaflet on web and Leaflet in a native WebView, with OpenStreetMap tiles and visible attribution.
- All 40 map destinations have sourced representative coordinates linked to Wikidata; nearby pins can cluster until users zoom in.
- Search/type/period/UNESCO filters, clusters, opt-in nearby location, direct-distance labels, route-stop selection, and external Google Maps direction links are implemented. The app does not invent travel times or route distances.
- The map image gallery includes ten crops from the user-supplied montage and three individually supplied images for Lodhi Garden, Tughlaqabad Fort, and Feroz Shah Kotla; image source and site attribution are disclosed as unverified.
- Initial UNESCO-cited timeline event records exist in `src/features/timeline/events.ts`; the interactive timeline screen is not complete.
- Then-vs-now comparison pages cover 40 destinations. Sites 1–7 use credited archival images (Purana Qila's date, photographer, and identification are uncertain); sites 8–40 show user-supplied board crops with unverified source, date, and reuse details. Viewpoint-matched current photography remains under research.
- Search metadata supports only fields already present in the directory; verified dynasty/period/style/UNESCO filters, list mode, and usage-based popularity sorting remain to be implemented.

## Phase 4 — Learning, games, and offline

**Status: not implemented**

- AI guide requires a server-side provider key, retrieval over reviewed source documents, rate limiting, and citations. No AI key belongs in the client.
- Quizzes, treasure hunts, architecture hotspots, and persisted attempts are not implemented.
- Offline guide download, file progress, sync, and conflict resolution are not implemented. Current saved state is not an offline-download claim.

## Phase 5 — Planning and community features

**Status: not implemented**

- Smart itineraries require verified coordinates and successful responses from a real routing service.
- Community submissions must remain private/pending until moderation. The schema provides draft tables/policies; no UI or deployed workflow exists.
- Offline sync and backend-enforced moderation interfaces remain outstanding.

## Phase 6 — Accessibility, localization, and release

**Status: partial foundation**

- English is the current interface language; Hindi translation files and a localization runtime are not implemented.
- Some controls have accessible names and navigation state; a full screen-reader, keyboard, contrast, zoom/font-scaling, and mobile audit is outstanding.
- Automated tests and a configured lint command are not present.
- Production hosting, Supabase deployment, AI/map secrets, native Android/iOS builds, app signing, and release pipelines are not configured.

## API-key summary

No map API key is needed for the current OpenStreetMap implementation. Future services may require credentials after implementation: Supabase project URL/publishable key for client access and an AI provider secret stored only on a trusted server. A later paid map/routing provider may require a restricted public token or server-side routing credential. See [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md).
