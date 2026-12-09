import type { ImageSourcePropType } from "react-native";

export type HeritageProfileImage = {
  source: ImageSourcePropType;
  alt: string;
};

const image = (source: ImageSourcePropType, name: string): HeritageProfileImage => ({
  source,
  alt: `User-supplied illustrative image labeled ${name}; source and licence not independently verified.`,
});

export const heritageProfileImages: Readonly<Record<string, HeritageProfileImage>> = {
  "qutub-minar": image(require("../../../assets/images/profiles/qutub-minar.jpg"), "Qutub Minar Complex"),
  "red-fort": image(require("../../../assets/images/profiles/red-fort.jpg"), "Red Fort"),
  "humayun-s-tomb": image(require("../../../assets/images/profiles/humayun-s-tomb.jpg"), "Humayun's Tomb"),
  "jama-masjid": image(require("../../../assets/images/profiles/jama-masjid.jpg"), "Jama Masjid"),
  "purana-qila": image(require("../../../assets/images/profiles/purana-qila.jpg"), "Purana Qila"),
  "jantar-mantar": image(require("../../../assets/images/profiles/jantar-mantar.jpg"), "Jantar Mantar"),
  "safdarjung-s-tomb": image(require("../../../assets/images/profiles/safdarjung-s-tomb.jpg"), "Safdarjung's Tomb"),
  "lodhi-garden": image(require("../../../assets/images/profiles/lodhi-garden.jpg"), "Lodhi Garden"),
  "tughlaqabad-fort": image(require("../../../assets/images/profiles/tughlaqabad-fort.jpg"), "Tughlaqabad Fort"),
  "hauz-khas-complex": image(require("../../../assets/images/profiles/hauz-khas-complex.jpg"), "Hauz Khas Complex"),
  "feroz-shah-kotla": image(require("../../../assets/images/profiles/feroz-shah-kotla.jpg"), "Feroz Shah Kotla"),
  "agrasen-ki-baoli": image(require("../../../assets/images/profiles/agrasen-ki-baoli.jpg"), "Agrasen ki Baoli"),
  "mehrauli-archaeological-park": image(require("../../../assets/images/profiles/mehrauli-archaeological-park.jpg"), "Mehrauli Archaeological Park"),
  "sunder-nursery": image(require("../../../assets/images/profiles/sunder-nursery.jpg"), "Sunder Nursery"),
  "chandni-chowk-and-shahjahanabad": image(require("../../../assets/images/profiles/chandni-chowk-and-shahjahanabad.jpg"), "Chandni Chowk and Shahjahanabad"),
  "fatehpuri-masjid": image(require("../../../assets/images/profiles/fatehpuri-masjid.jpg"), "Fatehpuri Masjid"),
  "kashmere-gate": image(require("../../../assets/images/profiles/kashmere-gate.jpg"), "Kashmere Gate"),
  "ghalibs-haveli": image(require("../../../assets/images/profiles/ghalibs-haveli.jpg"), "Ghalib's Haveli"),
  "india-gate": image(require("../../../assets/images/profiles/india-gate.jpg"), "India Gate"),
  "rashtrapati-bhavan": image(require("../../../assets/images/profiles/rashtrapati-bhavan.jpg"), "Rashtrapati Bhavan"),
  "old-parliament-house-samvidhan-sadan": image(require("../../../assets/images/profiles/old-parliament-house-samvidhan-sadan.jpg"), "Old Parliament House"),
  "connaught-place": image(require("../../../assets/images/profiles/connaught-place.jpg"), "Connaught Place"),
  "raj-ghat": image(require("../../../assets/images/profiles/raj-ghat.jpg"), "Raj Ghat"),
  "gandhi-smriti": image(require("../../../assets/images/profiles/gandhi-smriti.jpg"), "Gandhi Smriti"),
  "national-war-memorial": image(require("../../../assets/images/profiles/national-war-memorial.jpg"), "National War Memorial"),
  "teen-murti-bhavan-pradhanmantri-sangrahalaya": image(require("../../../assets/images/profiles/teen-murti-bhavan-pradhanmantri-sangrahalaya.jpg"), "Teen Murti Bhavan"),
  "st-james-church": image(require("../../../assets/images/profiles/st-james-church.jpg"), "St. James' Church"),
  "cathedral-church-of-the-redemption": image(require("../../../assets/images/profiles/cathedral-church-of-the-redemption.jpg"), "Cathedral Church of the Redemption"),
  "gurudwara-bangla-sahib": image(require("../../../assets/images/profiles/gurudwara-bangla-sahib.jpg"), "Gurudwara Bangla Sahib"),
  "gurudwara-sis-ganj-sahib": image(require("../../../assets/images/profiles/gurudwara-sis-ganj-sahib.jpg"), "Gurudwara Sis Ganj Sahib"),
  "gurudwara-rakab-ganj-sahib": image(require("../../../assets/images/profiles/gurudwara-rakab-ganj-sahib.jpg"), "Gurudwara Rakab Ganj Sahib"),
  "hazrat-nizamuddin-dargah": image(require("../../../assets/images/profiles/hazrat-nizamuddin-dargah.jpg"), "Hazrat Nizamuddin Dargah"),
  "lotus-temple": image(require("../../../assets/images/profiles/lotus-temple.jpg"), "Lotus Temple"),
  "akshardham-temple": image(require("../../../assets/images/profiles/akshardham-temple.jpg"), "Akshardham Temple"),
  "laxminarayan-temple-birla-mandir": image(require("../../../assets/images/profiles/laxminarayan-temple-birla-mandir.jpg"), "Laxminarayan Temple"),
  "iskcon-temple": image(require("../../../assets/images/profiles/iskcon-temple.jpg"), "ISKCON Temple"),
  "chhatarpur-temple": image(require("../../../assets/images/profiles/chhatarpur-temple.jpg"), "Chhatarpur Temple"),
  "kalkaji-temple": image(require("../../../assets/images/profiles/kalkaji-temple.jpg"), "Kalkaji Temple"),
  "national-museum": image(require("../../../assets/images/profiles/national-museum.jpg"), "National Museum"),
  "national-gallery-of-modern-art-jaipur-house": image(require("../../../assets/images/profiles/national-gallery-of-modern-art-jaipur-house.jpg"), "National Gallery of Modern Art"),
};

export function getHeritageProfileImage(slug: string) {
  return heritageProfileImages[slug] ?? null;
}
