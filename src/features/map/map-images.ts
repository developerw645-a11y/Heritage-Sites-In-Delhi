import type { ImageSourcePropType } from "react-native";
import { getHeritageProfileImage } from "@/features/heritage/profile-images";

export type HeritageMapImage = {
  source: ImageSourcePropType;
  alt: string;
  sourceNote: string;
};

const suppliedMontageImage = (source: ImageSourcePropType, siteName: string) => ({
  source,
  alt: `Illustrative image labeled ${siteName} in the user-supplied heritage montage.`,
  sourceNote:
    "Illustrative crop from the supplied montage; not independently verified as a documentary photograph.",
});

const suppliedSiteImage = (source: ImageSourcePropType, siteName: string) => ({
  source,
  alt: `User-supplied image associated with ${siteName}; source authenticity is unverified.`,
  sourceNote: `Image supplied for ${siteName}; its original source and site attribution have not been independently verified.`,
});

export const heritageMapImages: Readonly<Record<string, HeritageMapImage>> = {
  "qutub-minar": suppliedMontageImage(
    require("../../../assets/images/map/qutub-minar.jpg"),
    "Qutb Minar",
  ),
  "red-fort": suppliedMontageImage(
    require("../../../assets/images/map/red-fort.jpg"),
    "Red Fort",
  ),
  "humayun-s-tomb": suppliedMontageImage(
    require("../../../assets/images/map/humayuns-tomb.jpg"),
    "Humayun's Tomb",
  ),
  "purana-qila": suppliedMontageImage(
    require("../../../assets/images/map/purana-qila.jpg"),
    "Purana Qila",
  ),
  "jantar-mantar": suppliedMontageImage(
    require("../../../assets/images/map/jantar-mantar.jpg"),
    "Jantar Mantar",
  ),
  "safdarjung-s-tomb": suppliedMontageImage(
    require("../../../assets/images/map/safdarjungs-tomb.jpg"),
    "Safdarjung's Tomb",
  ),
  "lodhi-garden": suppliedSiteImage(
    require("../../../assets/images/map/lodhi-garden.jpg"),
    "Lodhi Garden",
  ),
  "tughlaqabad-fort": suppliedSiteImage(
    require("../../../assets/images/map/tughlaqabad-fort.jpg"),
    "Tughlaqabad Fort",
  ),
  "hauz-khas-complex": suppliedMontageImage(
    require("../../../assets/images/map/hauz-khas-complex.jpg"),
    "Hauz Khas Complex",
  ),
  "feroz-shah-kotla": suppliedSiteImage(
    require("../../../assets/images/map/feroz-shah-kotla.jpg"),
    "Feroz Shah Kotla",
  ),
  "agrasen-ki-baoli": suppliedMontageImage(
    require("../../../assets/images/map/agrasen-ki-baoli.jpg"),
    "Agrasen ki Baoli",
  ),
  "rashtrapati-bhavan": suppliedMontageImage(
    require("../../../assets/images/map/rashtrapati-bhavan.jpg"),
    "Rashtrapati Bhavan",
  ),
  "hazrat-nizamuddin-dargah": suppliedMontageImage(
    require("../../../assets/images/map/nizamuddin-dargah.jpg"),
    "Hazrat Nizamuddin Dargah",
  ),
};

export function getHeritageMapImage(siteSlug: string) {
  const mapImage = heritageMapImages[siteSlug];
  if (mapImage) return mapImage;

  const profileImage = getHeritageProfileImage(siteSlug);
  if (!profileImage) return null;

  return {
    ...profileImage,
    sourceNote:
      "User-supplied illustrative profile image; source and licence have not been independently verified.",
  };
}
