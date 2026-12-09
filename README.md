# Delhi Heritage Explorer

**Discover the stories behind the stones.** Delhi Heritage Explorer is a cross-platform Expo app for discovering Delhi's heritage. It includes a responsive web/Android experience, a curated place directory, source-backed profiles, an OpenStreetMap-based heritage map, a Gemini-backed AI guide, and five 20-question heritage quiz parts. The quizzes need no account or sign-in.

**For visitors, the no-install option is the hosted web app:** once deployed, open its HTTPS link in a modern phone, tablet, or desktop browser. This repository is not deployed yet. Developers still need Node.js/npm to run or build it; native Android/iOS apps require their normal platform tools and installation.

## What works in this milestone

- Shared Expo Router app for web and Android, with a responsive desktop header and mobile bottom navigation.
- Explore all 40 curated places, search by name or place type, filter by type, and sort alphabetically or by collection order.
- A profile page for each listed place, with unverified historical and visitor details explicitly withheld.
- Qutb Minar search, detailed source-backed profile, and local save/remove actions.
- Save and remove any directory entry; saved places are shared between Explore, profile, and Saved screens for the current app session.
- Wikimedia Commons image-search links for all 40 places. Search results are not treated as image licences or approved photo files.
- Accessible controls with labelled landmark imagery and keyboard-editable search.
- Bundled, licensed Qutb Minar photographs with visible author and licence credit.
- Interactive heritage map with search, filters, map pins, clusters, optional nearby lookup, and external directions.
- A browsable image strip for map places. Ten tiles are cropped from the supplied montage; three individual images supplied for Lodhi Garden, Tughlaqabad Fort, and Feroz Shah Kotla replace their montage crops. Image provenance is disclosed as unverified.
- All 40 curated places have representative coordinates sourced from Wikidata and linked from the map details; close pins may cluster until zoomed in.
- UNESCO-cited historical profile and a visible source link.
- A file-based directory for all 12 requested sections; planned integrations say what is missing instead of showing pretend maps or data.
- Five source-backed heritage quiz parts with 20 questions each and per-part progress saved locally on the current device; no sign-in or email required.
- Initial, UNESCO-cited Qutb Minar and Alai-Darwaza timeline records (data only; interactive timeline is not yet complete).
- A Supabase PostgreSQL migration proposal with owner-oriented RLS policies and 22 name-only draft site records. It has not been applied to a Supabase project or security-tested.

This is an evolving prototype, not the full feature list. The 40-place catalog includes source notes; operational visitor details are withheld unless verified. Quiz progress is stored on the current device and is not synced between devices. The AI Guide uses a deployed Supabase function with its provider key stored server-side. Map pins use sourced representative coordinates, not verified entrance points, and do not invent travel distances or durations. Supplied montage crops are illustrative and are not represented as licensed documentary photographs.

## Architecture

- **Expo Router** maps files in `src/app` to screens and keeps one navigation model for web and Android.
- **React Native components** in `src/components` provide the shared responsive layout and reusable interface.
- **Inter and Playfair Display** are loaded locally through Expo Fonts, with platform sans-serif and serif fallbacks.
- **Expo Linear Gradient** and **Expo Vector Icons** provide compatible shared visual components.
- **Heritage feature data** in `src/features/heritage` separates the 40-place directory from detailed profile summaries and source notes.
- **Map feature** in `src/features/map` keeps coordinate sources and image assets separate from the screen. Web uses React Leaflet; native uses Leaflet inside an Expo-compatible WebView, with OpenStreetMap tiles and no map API key.
- **Bookmark context** in `src/features/bookmarks` shares the current in-memory saved state across screens; there is no account or persistence service.
- **AI Heritage Guide** in `src/app/ai-guide.tsx` provides the responsive chat interface; `supabase/functions/ai-heritage-guide` retrieves relevant local profile records on the server and calls Gemini with a server-only key.
- **Games** in `src/app/games.tsx` provide five 20-question quiz parts and store best scores locally with AsyncStorage. No authentication or cloud progress service is used.
- **Supabase schema** in `supabase/migrations` defines heritage data, AI rate limits, and private game progress. Apply migrations with the linked Supabase CLI project before using cloud progress.
- **Design tokens** in `src/theme` centralize the palette, spacing, and typography.

## Project structure

```text
src/
  app/
    _layout.tsx
    index.tsx
    explore.tsx
    map.tsx
    ai-guide.tsx
    games.tsx
    auth/
      callback.tsx
    saved.tsx
    sections.tsx
    section/
      [slug].tsx
    heritage/
      [slug].tsx
      qutub-minar.tsx
  components/
    app-text.tsx
    heritage/
      heritage-site-card.tsx
      home-collection-preview.tsx
    heritage-photo.tsx
    site-header.tsx
  features/
    auth/
      auth-provider.tsx
    games/
      challenges.ts
    map/
      locations.ts
      map-images.ts
      map-canvas.web.tsx
      map-canvas.native.tsx
    bookmarks/
      bookmarks-provider.tsx
    heritage/
      qutub-minar.ts
      sites.ts
    navigation/
      sections.ts
    timeline/
      events.ts
  theme/
    tokens.ts
supabase/
  migrations/
    20260702000100_heritage_schema.sql
    20260702000500_ai_guide_rate_limits.sql
    20261210000000_game_progress.sql  # legacy schema; current quizzes use local storage
  functions/
    ai-heritage-guide/
      index.ts
assets/
  images/
    map/
    qutub-minar.jpg
    qutub-minar-wide.jpg
app.json
.env.example
package.json
tsconfig.json
```

## Prerequisites

- Node.js LTS (Node 22 or newer) and npm.
- For an Android emulator: Android Studio, an installed Android SDK and a configured emulator. For a physical Android device, install Expo Go compatible with this project's Expo SDK.
- For iOS native builds: a Mac with Xcode, or a configured EAS Build account. This project has not been tested on iOS.

## Install and launch

Open a terminal in this project folder and run:

```sh
npm install
```

To preview the web app, run:

```sh
npm run web
```

Then open the local URL printed by Expo (usually `http://localhost:8081`).

To launch on an Android emulator, start the emulator first, then run:

```sh
npm run android
```

Alternatively, run `npm start`, scan the QR code using Expo Go on a physical Android device on the same network, or press `a` in the terminal to open a running Android emulator. If local network discovery is blocked, try `npx expo start --tunnel`.

For iOS, use a Mac with Xcode and run `npm run ios` after installing the dependencies. iOS preview and native builds have not been verified from this Windows worktree.

To check the TypeScript project:

```sh
npm run typecheck
```

For platform bundle checks:

```sh
npx expo install --check
npx expo export --platform web
npx expo export --platform android
```

There is not yet a configured lint command or automated test suite. Web and Android exports verify JavaScript bundling; they do not replace testing on an Android device or emulator.

## Database and Supabase

The Games feature does not use Supabase or require database setup. The AI Guide uses a deployed Supabase function; its provider secret stays server-side. The older heritage migration's 22 destination rows remain draft names, not published facts.

See [DATABASE_SETUP.md](DATABASE_SETUP.md) for the AI Guide/database notes and [GAME_SETUP.md](GAME_SETUP.md) for quiz parts and local progress behavior.

## Environment variables and API credentials

`.env` is ignored by Git. Quiz play and local scores need no environment variables. The AI Guide endpoint is configured separately as described in [AI_SETUP.md](AI_SETUP.md).

No API key is needed for the current directory, profiles, or OpenStreetMap display. Future integrations have separate requirements:

- **Map display:** no credential; OpenStreetMap tiles are used. Review [MAP_SETUP.md](MAP_SETUP.md) before production use.
- **AI guide:** an AI provider secret stored only in a trusted server/edge-function secret store; never use an `EXPO_PUBLIC_` variable for it.
- **Routing:** directions open in Google Maps; a server-side credential is needed only if a future in-app routing service requires one.
- **Supabase:** used by the AI Guide's server-side function; no Supabase client key or sign-in is required for quizzes.
- **Offline content:** Requires Supabase Storage or equivalent plus authenticated backend policies; no storage account is connected.

Step-by-step setup: [GAME_SETUP.md](GAME_SETUP.md). Additional notes: [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md), [DATABASE_SETUP.md](DATABASE_SETUP.md), [AI_SETUP.md](AI_SETUP.md), [MAP_SETUP.md](MAP_SETUP.md), and [DEPLOYMENT.md](DEPLOYMENT.md).

## Screenshots

Screenshots are not committed yet. Add verified desktop, tablet, and mobile captures here after visual QA:

<!-- Add screenshots under docs/screenshots/ after capturing the running app. -->

## Deployment

No production host, signing credentials, or release pipeline is configured. For a web static export use `npx expo export --platform web`; see [DEPLOYMENT.md](DEPLOYMENT.md) for platform limitations and safe configuration.

## Troubleshooting

- **Node version error:** use Node.js 22.13 or newer, then reinstall with `npm install`.
- **Port 8081 is occupied:** stop the other dev server or run Expo with another port, for example `npx expo start --port 8082`.
- **Android device is not detected:** start an emulator in Android Studio or connect a device with USB debugging enabled; native Android launch has not been verified in this environment.
- **Web deep links return 404 after deployment:** configure the host's single-page fallback for Expo Router routes.
- **Map tiles are blank:** the interactive map needs an internet connection to load OpenStreetMap tiles; the Android WebView map also loads its Leaflet library from a CDN. No map credential is needed.
- **AI section shows setup details:** the AI service is not implemented; no generated uncited answer is shown.
- **Database migration fails:** use a disposable Supabase project, check extension availability and migration output, and do not bypass RLS. The proposed migration has not yet been applied or tested.

## Historical sources and imagery

The Qutb Minar profile cites the UNESCO World Heritage Centre entry for **Qutb Minar and its Monuments, Delhi**: <https://whc.unesco.org/en/list/233/>. Historical and architectural facts are limited to that published description. Current visiting hours, ticket prices, access conditions, and other operational information are intentionally omitted because they are not verified here.

The bundled profile photograph is [Qutb Minar in New Delhi 01](https://commons.wikimedia.org/wiki/File:Qutb_Minar_in_New_Delhi_01.jpg), by **Subrata Ghose**, shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The home hero uses a panoramic complex photograph by **Rangan Datta**, [Qutub Minar 24 1](https://commons.wikimedia.org/wiki/File:Qutub_Minar_24_1.jpg), shared under CC BY-SA 4.0. In-app photo credits link to each Commons file page. The photographs are not modified; image sizing in the app is presentation-only.

The app uses the 40-site catalog supplied for this milestone. Earlier directory-only image-search material is retained as a source-search fallback, not as a verified catalogue of photographs or as an official heritage register. Each place profile links to a Commons search where relevant; before using a result as an app image, verify its author, licence, attribution and reuse conditions.

The map gallery uses ten small crops from the montage provided in the conversation and three individual images later supplied for Lodhi Garden, Tughlaqabad Fort, and Feroz Shah Kotla. The supplied files did not include original source or licence information, and the site attribution has not been independently checked. The app discloses this uncertainty; verify provenance and licensing before presenting the images as documentary photography or publishing them independently.

The Then vs Now feature has THEN images for all 40 destinations. Sites 8–40 use the panels cropped from the user-supplied comparison boards; their original sources, dates, viewpoints, and reuse permissions were not included, so they are labeled as supplied references. Sites 1–7 use archival images from Wikimedia Commons with dates and image credits where recorded. The Purana Qila file has no credited photographer or confirmed date/site identification; the app marks those details as uncertain.

Archival-image credits and source records:

- Qutb Minar: Thomas Sutherland after Charles Ramus Forrest, lithograph dated 1824; British Library, X757(22); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Cuttub_Minar_in_the_Ruins_of_Ancient_Delhi_-_British_Library_X757(22).jpg); public domain (PD-Art / PD-old-100-expired).
- Red Fort: Dr. John Murray, Delhi Gate, 1858; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Delhi_Gate_of_the_Red_Fort_in_1858.jpg); marked public domain in India.
- Humayun's Tomb: John Murray, 1858; British Library collection; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Humayun%27s_Tomb,_with_the_Barber%27s_Tomb_in_the_foreground,_Delhi,_1858_photograph.jpg); public domain.
- Jama Masjid: Felice Beato, 1858; J. Paul Getty Museum; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Felice_Beato_(British,_born_Italy_-_(Entrance_to_the_Large_Mosque_of_Jumma_Musjid_in_Delhi)_-_Google_Art_Project.jpg); public domain (PD-old-100-expired).
- Purana Qila: “Old fort Delhi”; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Old_fort_delhi.jpg). The file page describes it as a 19th- or early 20th-century photograph but gives no photographer or source; the site's identification and date are unverified. Commons marks the file public domain in India.
- Jantar Mantar: Dr. John Murray, 1858; British Library, Murray Collection; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1857_ruins_jantar_mantar_observatory2.jpg); public domain.
- Safdarjung's Tomb: photographer unknown, circa 1870; Leiden University Library, KITLV 100513; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:KITLV_100513_-_Unknown_-_Tomb_of_Safdar_Jang_(Sufter_Jung)_from_the_18th_century_at_Delhi_in_British_India_-_Around_1870.tif); CC BY-SA 4.0.

## Environment and upcoming integrations

See [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) for implementation status and outstanding work.
