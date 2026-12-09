export type HeritageMapLocation = {
  slug: string;
  name: string;
  latitude: number | null;
  longitude: number | null;
  coordinateSourceUrl: string | null;
  period: string | null;
  dynasty: string | null;
  unescoListed: boolean | null;
};

const wikidataSource = (id: string) => `https://www.wikidata.org/wiki/${id}`;

const location = (
  slug: string,
  name: string,
  latitude: number,
  longitude: number,
  wikidataId: string,
  period: string | null = null,
  unescoListed: boolean | null = null,
): HeritageMapLocation => ({
  slug,
  name,
  latitude,
  longitude,
  coordinateSourceUrl: wikidataSource(wikidataId),
  period,
  dynasty: null,
  unescoListed,
});

export const heritageMapLocations: readonly HeritageMapLocation[] = [
  location(
    "qutub-minar",
    "Qutub Minar Complex",
    28.524355,
    77.185248,
    "Q187635",
    "Late 12th century onwards",
    true,
  ),
  location(
    "red-fort",
    "Red Fort",
    28.655833333333334,
    77.24027777777778,
    "Q45957",
    "Mughal period",
  ),
  location(
    "humayun-s-tomb",
    "Humayun's Tomb",
    28.593264,
    77.250602,
    "Q189648",
    "Mughal period",
  ),
  location(
    "jama-masjid",
    "Jama Masjid",
    28.650833,
    77.233056,
    "Q233678",
    "Mughal period",
  ),
  location(
    "purana-qila",
    "Purana Qila",
    28.60944444,
    77.24416667,
    "Q1151529",
    "16th century",
  ),
  location(
    "jantar-mantar",
    "Jantar Mantar",
    28.62710833,
    77.21647778,
    "Q2045115",
    "18th century",
  ),
  location(
    "safdarjung-s-tomb",
    "Safdarjung's Tomb",
    28.58929,
    77.21061,
    "Q375624",
    "Late Mughal period",
  ),
  location(
    "lodhi-garden",
    "Lodhi Garden",
    28.594444444444444,
    77.22,
    "Q2985076",
    "15th–16th century",
  ),
  location(
    "tughlaqabad-fort",
    "Tughlaqabad Fort",
    28.514614343,
    77.259971285,
    "Q2511605",
    "Early 14th century",
  ),
  location(
    "hauz-khas-complex",
    "Hauz Khas Complex",
    28.555,
    77.19194444,
    "Q4496635",
    "13th–14th century",
  ),
  location(
    "feroz-shah-kotla",
    "Feroz Shah Kotla",
    28.634963,
    77.2426934,
    "Q1187568",
    "14th century",
  ),
  location(
    "agrasen-ki-baoli",
    "Agrasen ki Baoli",
    28.6260838,
    77.2250128,
    "Q4693773",
    "Medieval period",
  ),
  location(
    "mehrauli-archaeological-park",
    "Mehrauli Archaeological Park",
    28.52083333,
    77.18666667,
    "Q6809814",
    "10th–19th century",
  ),
  location(
    "sunder-nursery",
    "Sunder Nursery",
    28.596874,
    77.245339,
    "Q15628824",
    "Mughal and modern",
  ),
  location(
    "chandni-chowk-and-shahjahanabad",
    "Chandni Chowk and Shahjahanabad",
    28.65596,
    77.23392,
    "Q3236763",
    "17th century",
  ),
  location(
    "fatehpuri-masjid",
    "Fatehpuri Masjid",
    28.65666667,
    77.2225,
    "Q1110101",
    "Mughal period",
  ),
  location(
    "kashmere-gate",
    "Kashmere Gate",
    28.666388888889,
    77.228888888889,
    "Q1196073",
    "17th century",
  ),
  location(
    "ghalibs-haveli",
    "Ghalib's Haveli",
    28.654416,
    77.2256905,
    "Q15816551",
  ),
  location(
    "india-gate",
    "India Gate",
    28.61286389,
    77.22930556,
    "Q245347",
    "British colonial period",
  ),
  location(
    "rashtrapati-bhavan",
    "Rashtrapati Bhavan",
    28.614342,
    77.199804,
    "Q677555",
    "British colonial period",
  ),
  location(
    "old-parliament-house-samvidhan-sadan",
    "Old Parliament House (Samvidhan Sadan)",
    28.61722222,
    77.21,
    "Q106103956",
    "British colonial period",
  ),
  location(
    "connaught-place",
    "Connaught Place",
    28.63277778,
    77.21972222,
    "Q2341950",
    "British colonial period",
  ),
  location(
    "raj-ghat",
    "Raj Ghat",
    28.64055,
    77.249433,
    "Q1210083",
    "Post-independence",
  ),
  location(
    "gandhi-smriti",
    "Gandhi Smriti",
    28.60186111,
    77.21436111,
    "Q1381516",
    "20th century",
  ),
  location(
    "national-war-memorial",
    "National War Memorial",
    28.61277222,
    77.23305278,
    "Q17747063",
    "Contemporary",
  ),
  location(
    "teen-murti-bhavan-pradhanmantri-sangrahalaya",
    "Teen Murti Bhavan / Pradhanmantri Sangrahalaya",
    28.6026,
    77.1988,
    "Q3595320",
  ),
  location(
    "st-james-church",
    "St. James' Church",
    28.665637,
    77.230784,
    "Q2985087",
    "British colonial period",
  ),
  location(
    "cathedral-church-of-the-redemption",
    "Cathedral Church of the Redemption",
    28.618038,
    77.201978,
    "Q5052220",
    "British colonial period",
  ),
  location(
    "gurudwara-bangla-sahib",
    "Gurudwara Bangla Sahib",
    28.6267,
    77.2089,
    "Q2375435",
  ),
  location(
    "gurudwara-sis-ganj-sahib",
    "Gurudwara Sis Ganj Sahib",
    28.6558,
    77.2325,
    "Q5620491",
  ),
  location(
    "gurudwara-rakab-ganj-sahib",
    "Gurudwara Rakab Ganj Sahib",
    28.618187,
    77.204813,
    "Q5619976",
  ),
  location(
    "hazrat-nizamuddin-dargah",
    "Hazrat Nizamuddin Dargah",
    28.59130556,
    77.24180556,
    "Q2983384",
  ),
  location("lotus-temple", "Lotus Temple", 28.553325, 77.2586, "Q940843", "Contemporary"),
  location(
    "akshardham-temple",
    "Akshardham Temple",
    28.6125,
    77.2773,
    "Q1849858",
    "Contemporary",
  ),
  location(
    "laxminarayan-temple-birla-mandir",
    "Laxminarayan Temple (Birla Mandir)",
    28.632777777778,
    77.198888888889,
    "Q2426584",
    "20th century",
  ),
  location(
    "iskcon-temple",
    "ISKCON Temple",
    28.55805556,
    77.24333333,
    "Q4500907",
    "Contemporary",
  ),
  location(
    "chhatarpur-temple",
    "Chhatarpur Temple",
    28.49438,
    77.18415,
    "Q12414975",
    "Modern",
  ),
  location(
    "kalkaji-temple",
    "Kalkaji Temple",
    28.54979444,
    77.26070833,
    "Q6353337",
    "18th century",
  ),
  location(
    "national-museum",
    "National Museum",
    28.61181111,
    77.21926111,
    "Q1356138",
    "Established 1949",
  ),
  location(
    "national-gallery-of-modern-art-jaipur-house",
    "National Gallery of Modern Art (Jaipur House)",
    28.610182,
    77.234401,
    "Q1338832",
    "Established 1954",
  ),
] as const;

export function hasMapCoordinates(
  location: HeritageMapLocation,
): location is HeritageMapLocation & {
  latitude: number;
  longitude: number;
  coordinateSourceUrl: string;
} {
  return (
    location.latitude !== null &&
    location.longitude !== null &&
    location.coordinateSourceUrl !== null
  );
}

export function clusterMapLocations(
  locations: readonly (HeritageMapLocation & {
    latitude: number;
    longitude: number;
    coordinateSourceUrl: string;
  })[],
  longitudeDelta: number,
) {
  const cellSize = Math.max(0.002, longitudeDelta / 12);
  const groups = new Map<string, typeof locations[number][]>();

  for (const location of locations) {
    const latitudeScale = Math.cos((location.latitude * Math.PI) / 180);
    const x = Math.floor((location.longitude * latitudeScale) / cellSize);
    const y = Math.floor(location.latitude / cellSize);
    const key = `${x}:${y}`;
    const group = groups.get(key);
    if (group) group.push(location);
    else groups.set(key, [location]);
  }

  return [...groups.values()].map((members) => ({
    latitude:
      members.reduce((sum, member) => sum + member.latitude, 0) /
      members.length,
    longitude:
      members.reduce((sum, member) => sum + member.longitude, 0) /
      members.length,
    locations: members,
  }));
}

export function distanceInKilometres(
  origin: { latitude: number; longitude: number },
  destination: { latitude: number; longitude: number },
) {
  const earthRadiusKilometres = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDifference = toRadians(destination.latitude - origin.latitude);
  const longitudeDifference = toRadians(destination.longitude - origin.longitude);
  const haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(origin.latitude)) *
      Math.cos(toRadians(destination.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;
  return 2 * earthRadiusKilometres *
    Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}
