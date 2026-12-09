export type HeritageSite = {
  name: string;
  slug: string;
  type: string;
  commonsSearchTerm: string;
  aliases: readonly string[];
};

type HeritageSiteEntry = {
  name: string;
  type: string;
  commonsSearchTerm: string;
  aliases?: readonly string[];
  slug?: string;
};

const imageSourcePack: readonly HeritageSiteEntry[] = [
  {
    name: "Qutb Minar Complex",
    slug: "qutub-minar",
    type: "Minaret and complex",
    commonsSearchTerm: "Qutb Minar complex Delhi",
    aliases: [
      "Qutub Minar",
      "Qutb Minar",
      "unesco",
      "world heritage",
      "early 13th century",
      "72.5 metres",
      "red sandstone",
      "architecture",
    ],
  },
  { name: "Red Fort", type: "Fort", commonsSearchTerm: "Red Fort Delhi" },
  {
    name: "Humayun's Tomb",
    type: "Tomb",
    commonsSearchTerm: "Humayun's Tomb Delhi",
  },
  { name: "Jama Masjid", type: "Mosque", commonsSearchTerm: "Jama Masjid Delhi" },
  { name: "Purana Qila", type: "Fort", commonsSearchTerm: "Purana Qila Delhi" },
  {
    name: "Jantar Mantar",
    type: "Observatory",
    commonsSearchTerm: "Jantar Mantar Delhi",
  },
  {
    name: "Safdarjung's Tomb",
    type: "Tomb",
    commonsSearchTerm: "Safdarjung's Tomb Delhi",
  },
  { name: "Lodhi Garden", type: "Garden", commonsSearchTerm: "Lodhi Garden Delhi" },
  {
    name: "Tughlaqabad Fort",
    type: "Fort",
    commonsSearchTerm: "Tughlaqabad Fort Delhi",
  },
  {
    name: "Hauz Khas Complex",
    type: "Historic complex",
    commonsSearchTerm: "Hauz Khas Complex Delhi",
  },
  {
    name: "Feroz Shah Kotla",
    type: "Historic complex",
    commonsSearchTerm: "Feroz Shah Kotla Delhi",
  },
  {
    name: "Agrasen ki Baoli",
    type: "Stepwell",
    commonsSearchTerm: "Agrasen ki Baoli Delhi",
  },
  {
    name: "Mehrauli Archaeological Park",
    type: "Archaeological park",
    commonsSearchTerm: "Mehrauli Archaeological Park Delhi",
  },
  {
    name: "Sunder Nursery",
    type: "Heritage garden",
    commonsSearchTerm: "Sunder Nursery Delhi",
  },
  {
    name: "Chandni Chowk and Shahjahanabad",
    type: "Historic district",
    commonsSearchTerm: "Chandni Chowk Shahjahanabad Delhi",
  },
  {
    name: "Fatehpuri Masjid",
    type: "Mosque",
    commonsSearchTerm: "Fatehpuri Masjid Delhi",
  },
  {
    name: "Kashmere Gate",
    type: "Historic gate",
    commonsSearchTerm: "Kashmere Gate Delhi India",
  },
  {
    name: "Ghalib's Haveli",
    slug: "ghalibs-haveli",
    type: "Historic house",
    commonsSearchTerm: "Ghalib's Haveli Ballimaran Delhi",
  },
  { name: "India Gate", type: "Memorial", commonsSearchTerm: "India Gate Delhi" },
  {
    name: "Rashtrapati Bhavan",
    type: "Government residence",
    commonsSearchTerm: "Rashtrapati Bhavan Delhi",
  },
  {
    name: "Old Parliament House (Samvidhan Sadan)",
    type: "Civic landmark",
    commonsSearchTerm: "Old Parliament House Samvidhan Sadan Delhi",
  },
  {
    name: "Connaught Place",
    type: "Historic district",
    commonsSearchTerm: "Connaught Place New Delhi",
  },
  { name: "Raj Ghat", type: "Memorial", commonsSearchTerm: "Raj Ghat Delhi" },
  {
    name: "Gandhi Smriti",
    type: "Museum and memorial",
    commonsSearchTerm: "Gandhi Smriti Delhi",
  },
  {
    name: "National War Memorial",
    type: "Memorial",
    commonsSearchTerm: "National War Memorial Delhi",
  },
  {
    name: "Teen Murti Bhavan / Pradhanmantri Sangrahalaya",
    type: "Museum",
    commonsSearchTerm: "Teen Murti Bhavan Pradhanmantri Sangrahalaya Delhi",
  },
  {
    name: "St. James' Church",
    type: "Church",
    commonsSearchTerm: "St James Church Kashmere Gate Delhi",
  },
  {
    name: "Cathedral Church of the Redemption",
    type: "Church",
    commonsSearchTerm: "Cathedral Church of the Redemption Delhi",
  },
  {
    name: "Gurudwara Bangla Sahib",
    type: "Gurudwara",
    commonsSearchTerm: "Gurudwara Bangla Sahib Delhi",
  },
  {
    name: "Gurudwara Sis Ganj Sahib",
    type: "Gurudwara",
    commonsSearchTerm: "Gurudwara Sis Ganj Sahib Delhi",
  },
  {
    name: "Gurudwara Rakab Ganj Sahib",
    type: "Gurudwara",
    commonsSearchTerm: "Gurudwara Rakab Ganj Sahib Delhi",
  },
  {
    name: "Hazrat Nizamuddin Dargah",
    type: "Dargah",
    commonsSearchTerm: "Hazrat Nizamuddin Dargah Delhi",
    aliases: ["Nizamuddin Dargah"],
  },
  {
    name: "Lotus Temple",
    type: "House of worship",
    commonsSearchTerm: "Lotus Temple Delhi",
  },
  {
    name: "Akshardham Temple",
    type: "Temple",
    commonsSearchTerm: "Akshardham Temple Delhi",
  },
  {
    name: "Laxminarayan Temple (Birla Mandir)",
    type: "Temple",
    commonsSearchTerm: "Laxminarayan Temple Birla Mandir Delhi",
  },
  {
    name: "ISKCON Temple",
    type: "Temple",
    commonsSearchTerm: "ISKCON Temple Delhi",
  },
  {
    name: "Chhatarpur Temple",
    type: "Temple",
    commonsSearchTerm: "Chhatarpur Temple Delhi",
  },
  {
    name: "Kalkaji Temple",
    type: "Temple",
    commonsSearchTerm: "Kalkaji Temple Delhi",
  },
  {
    name: "National Museum",
    type: "Museum",
    commonsSearchTerm: "National Museum New Delhi",
  },
  {
    name: "National Gallery of Modern Art (Jaipur House)",
    type: "Museum",
    commonsSearchTerm: "National Gallery of Modern Art Jaipur House Delhi",
  },
];

function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toHeritageSite(entry: HeritageSiteEntry): HeritageSite {
  return {
    ...entry,
    slug: entry.slug ?? createSlug(entry.name),
    aliases: entry.aliases ?? [],
  };
}

export const heritageSites = [
  ...imageSourcePack.map(toHeritageSite),
] as const;

export const heritageSiteBySlug = new Map(
  heritageSites.map((site) => [site.slug, site] as const),
);

export function getCommonsSearchUrl(searchTerm: string) {
  const encodedTerm = encodeURIComponent(searchTerm).replace(/'/g, "%27");
  return `https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodedTerm}`;
}

export const heritageSiteTypes = [
  ...new Set(heritageSites.map((site) => site.type)),
].sort((a, b) => a.localeCompare(b));
