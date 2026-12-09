import type { ImageSourcePropType } from "react-native";

type ThenImage = {
  source: ImageSourcePropType;
  alt: string;
  kind: "provided" | "archival";
  label: string;
  date: string | null;
  attribution: string;
  sourcePage?: string;
};

const image = (source: ImageSourcePropType, place: string): ThenImage => ({
  source,
  alt: `User-supplied THEN comparison image for ${place}; original source, date, and licence are unverified.`,
  kind: "provided",
  label: "THEN · PROVIDED",
  date: null,
  attribution: "User-supplied comparison-board image. Its original source, date, viewpoint, and reuse permission are unverified.",
});

const archivalImage = (
  source: ImageSourcePropType,
  alt: string,
  date: string | null,
  attribution: string,
  sourcePage: string,
): ThenImage => ({
  source,
  alt,
  kind: "archival",
  label: "THEN · ARCHIVE",
  date,
  attribution,
  sourcePage,
});

export const thenImages: Readonly<Record<string, ThenImage>> = {
  "qutub-minar": archivalImage(
    require("../../../assets/images/then-vs-now/qutub-minar.jpg"),
    "1824 lithograph of Qutb Minar in the ruins of ancient Delhi, by Thomas Sutherland after Charles Ramus Forrest.",
    "1824 · lithograph",
    "Thomas Sutherland after Charles Ramus Forrest; British Library, X757(22). Public domain (PD-Art / PD-old-100-expired).",
    "https://commons.wikimedia.org/wiki/File:The_Cuttub_Minar_in_the_Ruins_of_Ancient_Delhi_-_British_Library_X757(22).jpg",
  ),
  "red-fort": archivalImage(
    require("../../../assets/images/then-vs-now/red-fort.jpg"),
    "Delhi Gate of the Red Fort in 1858, photographed by Dr. John Murray.",
    "1858 · photograph",
    "Dr. John Murray; Murray Collection, via Wikimedia Commons. Public domain in India.",
    "https://commons.wikimedia.org/wiki/File:Delhi_Gate_of_the_Red_Fort_in_1858.jpg",
  ),
  "humayun-s-tomb": archivalImage(
    require("../../../assets/images/then-vs-now/humayun-s-tomb.jpg"),
    "Humayun's Tomb with the Barber's Tomb in the foreground, photographed in 1858 by John Murray.",
    "1858 · photograph",
    "John Murray; British Library collection, via Wikimedia Commons. Public domain.",
    "https://commons.wikimedia.org/wiki/File:Humayun%27s_Tomb,_with_the_Barber%27s_Tomb_in_the_foreground,_Delhi,_1858_photograph.jpg",
  ),
  "jama-masjid": archivalImage(
    require("../../../assets/images/then-vs-now/jama-masjid.jpg"),
    "Entrance to the Large Mosque of Jumma Musjid in Delhi, photographed in 1858 by Felice Beato.",
    "1858 · photograph",
    "Felice Beato; J. Paul Getty Museum, via Wikimedia Commons. Public domain (PD-old-100-expired).",
    "https://commons.wikimedia.org/wiki/File:Felice_Beato_(British,_born_Italy_-_(Entrance_to_the_Large_Mosque_of_Jumma_Musjid_in_Delhi)_-_Google_Art_Project.jpg",
  ),
  "purana-qila": archivalImage(
    require("../../../assets/images/then-vs-now/purana-qila.jpg"),
    "Archival image titled Old fort Delhi; its exact date, photographer, and site identification are unverified.",
    null,
    "File page describes this as a 19th- or early 20th-century photograph, but provides no photographer or source. Commons marks it public domain in India; the site's identification is unverified.",
    "https://commons.wikimedia.org/wiki/File:Old_fort_delhi.jpg",
  ),
  "jantar-mantar": archivalImage(
    require("../../../assets/images/then-vs-now/jantar-mantar.jpg"),
    "Jantar Mantar observatory in Delhi in 1858, photographed by Dr. John Murray after damage during the fighting.",
    "1858 · photograph",
    "Dr. John Murray; British Library, Murray Collection, via Wikimedia Commons. Public domain.",
    "https://commons.wikimedia.org/wiki/File:1857_ruins_jantar_mantar_observatory2.jpg",
  ),
  "safdarjung-s-tomb": archivalImage(
    require("../../../assets/images/then-vs-now/safdarjung-s-tomb.jpg"),
    "Tomb of Safdar Jang in Delhi, circa 1870; photographer unknown.",
    "c. 1870 · photograph",
    "Photographer unknown; Leiden University Library, KITLV 100513. CC BY-SA 4.0.",
    "https://commons.wikimedia.org/wiki/File:KITLV_100513_-_Unknown_-_Tomb_of_Safdar_Jang_(Sufter_Jung)_from_the_18th_century_at_Delhi_in_British_India_-_Around_1870.tif",
  ),
  "lodhi-garden": image(require("../../../assets/images/then-vs-now/lodhi-garden.jpg"), "Lodhi Garden"),
  "tughlaqabad-fort": image(require("../../../assets/images/then-vs-now/tughlaqabad-fort.jpg"), "Tughlaqabad Fort"),
  "hauz-khas-complex": image(require("../../../assets/images/then-vs-now/hauz-khas-complex.jpg"), "Hauz Khas Complex"),
  "feroz-shah-kotla": image(require("../../../assets/images/then-vs-now/feroz-shah-kotla.jpg"), "Feroz Shah Kotla"),
  "agrasen-ki-baoli": image(require("../../../assets/images/then-vs-now/agrasen-ki-baoli.jpg"), "Agrasen ki Baoli"),
  "mehrauli-archaeological-park": image(require("../../../assets/images/then-vs-now/mehrauli-archaeological-park.jpg"), "Mehrauli Archaeological Park"),
  "sunder-nursery": image(require("../../../assets/images/then-vs-now/sunder-nursery.jpg"), "Sunder Nursery"),
  "chandni-chowk-and-shahjahanabad": image(require("../../../assets/images/then-vs-now/chandni-chowk-and-shahjahanabad.jpg"), "Chandni Chowk and Shahjahanabad"),
  "fatehpuri-masjid": image(require("../../../assets/images/then-vs-now/fatehpuri-masjid.jpg"), "Fatehpuri Masjid"),
  "kashmere-gate": image(require("../../../assets/images/then-vs-now/kashmere-gate.jpg"), "Kashmere Gate"),
  "ghalibs-haveli": image(require("../../../assets/images/then-vs-now/ghalibs-haveli.jpg"), "Ghalib's Haveli"),
  "india-gate": image(require("../../../assets/images/then-vs-now/india-gate.jpg"), "India Gate"),
  "rashtrapati-bhavan": image(require("../../../assets/images/then-vs-now/rashtrapati-bhavan.jpg"), "Rashtrapati Bhavan"),
  "old-parliament-house-samvidhan-sadan": image(require("../../../assets/images/then-vs-now/old-parliament-house-samvidhan-sadan.jpg"), "Old Parliament House / Samvidhan Sadan"),
  "connaught-place": image(require("../../../assets/images/then-vs-now/connaught-place.jpg"), "Connaught Place"),
  "raj-ghat": image(require("../../../assets/images/then-vs-now/raj-ghat.jpg"), "Raj Ghat"),
  "gandhi-smriti": image(require("../../../assets/images/then-vs-now/gandhi-smriti.jpg"), "Gandhi Smriti"),
  "national-war-memorial": image(require("../../../assets/images/then-vs-now/national-war-memorial.jpg"), "National War Memorial"),
  "teen-murti-bhavan-pradhanmantri-sangrahalaya": image(require("../../../assets/images/then-vs-now/teen-murti-bhavan-pradhanmantri-sangrahalaya.jpg"), "Teen Murti Bhavan / Pradhanmantri Sangrahalaya"),
  "st-james-church": image(require("../../../assets/images/then-vs-now/st-james-church.jpg"), "St. James' Church"),
  "cathedral-church-of-the-redemption": image(require("../../../assets/images/then-vs-now/cathedral-church-of-the-redemption.jpg"), "Cathedral Church of the Redemption"),
  "gurudwara-bangla-sahib": image(require("../../../assets/images/then-vs-now/gurudwara-bangla-sahib.jpg"), "Gurudwara Bangla Sahib"),
  "gurudwara-sis-ganj-sahib": image(require("../../../assets/images/then-vs-now/gurudwara-sis-ganj-sahib.jpg"), "Gurudwara Sis Ganj Sahib"),
  "gurudwara-rakab-ganj-sahib": image(require("../../../assets/images/then-vs-now/gurudwara-rakab-ganj-sahib.jpg"), "Gurudwara Rakab Ganj Sahib"),
  "hazrat-nizamuddin-dargah": image(require("../../../assets/images/then-vs-now/hazrat-nizamuddin-dargah.jpg"), "Hazrat Nizamuddin Dargah"),
  "lotus-temple": image(require("../../../assets/images/then-vs-now/lotus-temple.jpg"), "Lotus Temple"),
  "akshardham-temple": image(require("../../../assets/images/then-vs-now/akshardham-temple.jpg"), "Akshardham Temple"),
  "laxminarayan-temple-birla-mandir": image(require("../../../assets/images/then-vs-now/laxminarayan-temple-birla-mandir.jpg"), "Laxminarayan Temple / Birla Mandir"),
  "iskcon-temple": image(require("../../../assets/images/then-vs-now/iskcon-temple.jpg"), "ISKCON Temple"),
  "chhatarpur-temple": image(require("../../../assets/images/then-vs-now/chhatarpur-temple.jpg"), "Chhatarpur Temple"),
  "kalkaji-temple": image(require("../../../assets/images/then-vs-now/kalkaji-temple.jpg"), "Kalkaji Temple"),
  "national-museum": image(require("../../../assets/images/then-vs-now/national-museum.jpg"), "National Museum"),
  "national-gallery-of-modern-art-jaipur-house": image(require("../../../assets/images/then-vs-now/national-gallery-of-modern-art-jaipur-house.jpg"), "National Gallery of Modern Art"),
};

export function getThenImage(slug: string) {
  return thenImages[slug] ?? null;
}
