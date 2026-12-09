# Heritage map and routing setup

## Current implementation

- The web map uses Leaflet/React Leaflet. The native map uses Leaflet in `react-native-webview`.
- Map tiles come from OpenStreetMap's public tile service, with attribution displayed in the map.
- No Mapbox or Google Maps API key is needed. The map needs an internet connection; the native screen loads Leaflet from the unpkg CDN and tiles from OpenStreetMap.
- All 40 curated destinations have representative coordinates linked to their Wikidata entries. Nearby points can appear as numbered clusters until the map is zoomed in.
- The coordinate source link opens the corresponding Wikidata entry; the OpenStreetMap basemap is a separate service.
- Location permission is requested only after the visitor taps **Find nearby places**. Nearby distances are direct, great-circle distances, not travel estimates.
- Route stops open Google Maps using a URL. Google Maps calculates actual travel directions; the app does not calculate or display route duration.
- The map gallery uses ten crops from the user-supplied montage and individual images later supplied for Lodhi Garden, Tughlaqabad Fort, and Feroz Shah Kotla. Their original source and site attribution are not verified; the interface discloses that limitation.

## Before production

- Review the OpenStreetMap tile usage policy and attribution requirements. The public tile service is not a guaranteed high-volume production CDN; select a compliant tile host before launch if usage grows.
- The coordinates are sourced, but have not been independently field-checked as visitor entrances. Review each location and entrance before relying on them for visitor navigation; do not imply that map pins mark entrances.
- Request device location only after an explicit action, handle denial, and avoid retaining precise coordinates unnecessarily.
- Replace montage crops with source-verified, appropriately licensed image files before using them as documentary photos or distributing them independently.
- Test browser and Android behavior on real networks and devices. The Android JavaScript export does not by itself prove a native WebView has loaded tiles successfully.
- If switching to a paid map or routing provider later, use platform-restricted public credentials where appropriate, review billing/attribution, and never put secret keys in the client.

For general credential guidance, see [CREDENTIALS_GUIDE.md](CREDENTIALS_GUIDE.md).
