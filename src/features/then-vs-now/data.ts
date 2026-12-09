export type ComparisonStatus =
  | "archival_research_in_progress"
  | "historical_image_available"
  | "present_image_available"
  | "published"
  | "unavailable";

export type ComparisonMode = "slider" | "side-by-side" | "periods";

export type ComparisonSubject = {
  name: string;
  description: string;
};

export type ComparisonRecord = {
  slug: string;
  name: string;
  category: "Medieval, Mughal and Historic" | "Colonial and National" | "Religious and Cultural" | "Museums";
  status: ComparisonStatus;
  historicalDate: string | null;
  presentDate: string | null;
  summary: string;
  transformation: string;
  subjects: readonly ComparisonSubject[];
  historical: string;
  present: string;
  surviving: string;
  changed: string;
  restored: string;
};

const statusLabel: Record<ComparisonStatus, string> = {
  published: "Comparison published",
  historical_image_available: "Historical image available",
  present_image_available: "Present-day image available",
  archival_research_in_progress: "Archival research in progress",
  unavailable: "Reliable visual evidence unavailable",
};

export function getComparisonStatusLabel(status: ComparisonStatus) {
  return statusLabel[status];
}

export const comparisonRecords: readonly ComparisonRecord[] = [
  ["qutub-minar","Qutub Minar Complex","Medieval, Mughal and Historic","The complex grew from Qutb al-Din Aibak's 1199 project under Iltutmish and later rulers.","The archaeological landscape and visitor infrastructure changed around surviving medieval monuments.","Qutub Minar","Quwwat-ul-Islam Mosque","Iron Pillar","Iltutmish's Tomb","Alai Darwaza","Alai Minar"],
  ["red-fort","Red Fort","Medieval, Mughal and Historic","A Mughal palace-fort became a colonial military installation and later a national monument.","Surviving imperial structures coexist with British alterations, conservation work and national ceremonial use.","Lahori Gate","Delhi Gate","Diwan-i-Aam","Diwan-i-Khas","Rang Mahal","Moti Masjid","Hayat Bakhsh Bagh","Fort walls"],
  ["humayun-s-tomb","Humayun's Tomb","Medieval, Mughal and Historic","Bega Begum commissioned the 1565–1570 mausoleum; modern conservation restored garden and masonry relationships.","The garden, water systems and surrounding landscape have been conserved and renewed.","Main mausoleum","Main dome","Charbagh","Water channels","Main gateway","Isa Khan's Tomb","Garden landscape"],
  ["jama-masjid","Jama Masjid","Medieval, Mughal and Historic","Shah Jahan built Masjid-i-Jahan-Numa from 1650 to 1656.","The congregational mosque remains active while its surroundings have become more densely urban.","Prayer hall","Marble domes","Minarets","Courtyard","Eastern entrance","Red sandstone exterior","Chandni Chowk setting"],
  ["purana-qila","Purana Qila","Medieval, Mughal and Historic","Humayun's Dinpanah and Sher Shah Suri's rebuilding produced the visible fortified complex.","The fort changed from a fortified city to a protected archaeological and public heritage site.","Bara Darwaza","Qila-i-Kuhna Mosque","Sher Mandal","Fort walls","Archaeological remains","Moat and water landscape"],
  ["jantar-mantar","Jantar Mantar","Medieval, Mughal and Historic","Sawai Jai Singh II established the observatory around 1724.","Urban growth and conservation affect instrument visibility and the surrounding landscape.","Samrat Yantra","Jai Prakash Yantra","Ram Yantra","Misra Yantra","Observatory landscape","Urban setting"],
  ["safdarjung-s-tomb","Safdarjung's Tomb","Medieval, Mughal and Historic","Shuja-ud-Daula commissioned the late-Mughal mausoleum around 1753–1754.","Garden restoration and urban surroundings now frame the surviving funerary complex.","Main mausoleum","Central dome","Four towers","Charbagh","Gateway","Tomb chamber","Garden pathways"],
  ["lodhi-garden","Lodhi Garden","Medieval, Mughal and Historic","A medieval funerary landscape became Lady Willingdon Park in 1936 and Lodhi Garden after independence.","Public gardens and conservation now preserve scattered medieval tombs within an urban park.","Muhammad Shah's Tomb","Sikandar Lodi's Tomb","Bara Gumbad","Shish Gumbad","Athpula Bridge","Historic landscape","Present garden"],
  ["tughlaqabad-fort","Tughlaqabad Fort","Medieval, Mughal and Historic","Ghiyas-ud-din Tughlaq founded the fort around 1321 and later his tomb was linked to it by a causeway.","Deterioration, vegetation and changed surroundings dominate surviving defensive ruins.","Outer walls","Gateways","Bastions","Citadel","Palace remains","Reservoirs","Ghiyas-ud-din's Tomb","Causeway"],
  ["hauz-khas-complex","Hauz Khas Complex","Medieval, Mughal and Historic","Alauddin Khalji created the reservoir and Firoz Shah Tughlaq restored it with a madrasa and funerary complex.","The medieval complex now sits beside a dense modern urban and cultural district.","Hauz reservoir","Madrasa","Firoz Shah's Tomb","Mosque","Pillared corridors","Lakeside structures","Hauz Khas Village"],
  ["feroz-shah-kotla","Feroz Shah Kotla","Medieval, Mughal and Historic","Firoz Shah Tughlaq founded Firozabad around 1354 and installed an earlier Ashokan pillar.","The citadel deteriorated but stone walls, mosque remains and the pillar platform survive.","Ashokan Pillar","Pyramidal platform","Jami Masjid","Fortifications","Palace ruins","Underground structures","Historic landscape"],
  ["agrasen-ki-baoli","Agrasen ki Baoli","Medieval, Mughal and Historic","The surviving medieval stepwell functioned as groundwater infrastructure.","The baoli survives within a dense modern urban setting following conservation and renewed public access.","Upper approach","Descending staircase","Three levels","Arched niches","Stone corridors","Lowest access","Urban setting"],
  ["mehrauli-archaeological-park","Mehrauli Archaeological Park","Medieval, Mughal and Historic","Multiple structures accumulated across Sultanate, Mughal and colonial periods.","Conservation presents the park as a layered archaeological landscape rather than a single monument.","Balban's Tomb","Jamali Kamali Mosque","Jamali Kamali Tomb","Rajon ki Baoli","Quli Khan's Tomb","Zafar Mahal","Metcalfe's Folly"],
  ["sunder-nursery","Sunder Nursery","Medieval, Mughal and Historic","The Mughal landscape later became a colonial nursery and underwent major restoration from 2007.","Historic monuments, water systems and biodiversity now form a public heritage park.","Sunder Burj","Sunderwala Mahal","Lakkarwala Burj","Water structures","Early nursery","Pre-restoration landscape","Restored park"],
  ["chandni-chowk-and-shahjahanabad","Chandni Chowk and Shahjahanabad","Medieval, Mughal and Historic","A planned Mughal capital avenue became a colonial and modern commercial district.","Traffic, shopfronts, buildings and public spaces changed while the street network survives.","Chandni Chowk","Historic market buildings","Old havelis","Dariba Kalan","Khari Baoli","Canal system","Street transport","Old gates"],
  ["fatehpuri-masjid","Fatehpuri Masjid","Medieval, Mughal and Historic","Fatehpuri Begum built the mosque in 1650 at the western end of Chandni Chowk.","Its setting became denser and it remains active as a congregational mosque.","Facade","Dome","Prayer hall","Courtyard","Entrance","Chandni Chowk setting"],
  ["kashmere-gate","Kashmere Gate","Medieval, Mughal and Historic","The Mughal northern gate was damaged during 1857 and later integrated into a new urban fabric.","Only portions of the defensive structure remain amid modern roads and institutions.","Original gate","1857 damage","Colonial surroundings","Remaining structure","Present surroundings"],
  ["ghalibs-haveli","Ghalib's Haveli","Medieval, Mughal and Historic","The historic residence became associated with Mirza Ghalib's final years and later a literary museum.","The building was conserved and interpreted as Ghalib's memorial while Old Delhi changed around it.","Facade","Courtyard","Architectural features","Earlier condition","Museum conversion","Present museum"],
  ["india-gate","India Gate","Colonial and National","A colonial First World War memorial became a major symbol of independent India.","Its ceremonial surroundings and memorial infrastructure changed substantially after 1972 and 2022.","Construction phase","Completed arch","Historical surroundings","Amar Jawan Jyoti","Present memorial","National War Memorial relationship"],
  ["rashtrapati-bhavan","Rashtrapati Bhavan","Colonial and National","The Viceroy's House developed from 1912 to 1929 and became the President's residence in 1947.","Ceremonial, estate and garden functions changed while the building survived.","Viceroy's House","Central dome","Facade","Colonnades","Durbar Hall","Amrit Udyan","Construction views"],
  ["old-parliament-house-samvidhan-sadan","Old Parliament House / Samvidhan Sadan","Colonial and National","The Council House became independent India's Parliament and was renamed Samvidhan Sadan in 2023.","Legislative chambers and institutional use changed while the circular building was retained.","Council House","Construction","Circular exterior","Central Hall","Chambers","Historic proceedings","Present building"],
  ["connaught-place","Connaught Place","Colonial and National","The planned 1929–1934 commercial centre became a modern urban retail district.","Shopfronts, transport and public space evolved around the concentric layout.","Inner Circle","Middle Circle","Outer Circle","Historic shopfronts","Central park","Present centre"],
  ["raj-ghat","Raj Ghat","Colonial and National","Gandhi's cremation site became a simple national memorial in 1948.","The surrounding memorial landscape expanded without materially obscuring the open-sky platform.","Cremation landscape","Early platform","Black marble platform","Gardens","Present memorial"],
  ["gandhi-smriti","Gandhi Smriti","Colonial and National","Birla House was converted into the memorial preserving Gandhi's final days.","Museum and memorial facilities replaced the former private residential interior.","Birla House","Gandhi's room","Prayer ground","Martyr's Column","Earlier memorial","Present museum"],
  ["national-war-memorial","National War Memorial","Colonial and National","The memorial landscape was created in 2019 around the Central Vista.","The completed chakras and ceremonial approach changed the surrounding India Gate landscape.","India Gate surroundings","Construction","Amar Chakra","Veerta Chakra","Tyag Chakra","Rakshak Chakra","Present memorial"],
  ["teen-murti-bhavan-pradhanmantri-sangrahalaya","Teen Murti Bhavan / Pradhanmantri Sangrahalaya","Colonial and National","The colonial residence became Nehru's home, then a memorial and now a Prime Ministers' museum.","The old building was retained while a major new museum campus was added.","Colonial building","Teen Murti exterior","Nehru residence","Nehru Museum","New museum construction","Present campus"],
  ["st-james-church","St. James' Church","Colonial and National","James Skinner commissioned and consecrated the church in 1826–1836.","It remains active while Kashmere Gate and the colonial surroundings have changed.","Church exterior","Main dome","Interior","Cemetery","Colonial surroundings","Present church"],
  ["cathedral-church-of-the-redemption","Cathedral Church of the Redemption","Colonial and National","Henry Medd designed the Anglican cathedral for colonial New Delhi.","Its worship role continues while its institutional surroundings became republican-era India.","Construction","1931 appearance","Exterior","Dome","Interior","Present cathedral"],
  ["gurudwara-bangla-sahib","Gurudwara Bangla Sahib","Religious and Cultural","The historically associated 1664 site developed from a palace and early shrine into a major gurudwara.","Golden domes, sarovar and langar facilities expanded substantially.","Historical site","Early shrine","Sarovar","Historic structure","Golden domes","Langar","Present complex"],
  ["gurudwara-sis-ganj-sahib","Gurudwara Sis Ganj Sahib","Religious and Cultural","A shrine established in 1783 developed around the traditional martyrdom site of Guru Tegh Bahadur.","Chandni Chowk surroundings and the shrine complex changed while the sacred association remained.","Original shrine","Earlier building","Historic Chandni Chowk","Later expansion","Present gurudwara"],
  ["gurudwara-rakab-ganj-sahib","Gurudwara Rakab Ganj Sahib","Religious and Cultural","The shrine developed around traditions concerning Guru Tegh Bahadur's cremation.","Modern institutional additions and the Parliament-area setting replaced earlier surroundings.","Earliest shrine","Historical building","Earlier landscape","Architectural expansion","Present gurudwara"],
  ["hazrat-nizamuddin-dargah","Hazrat Nizamuddin Dargah","Religious and Cultural","The 14th-century shrine repeatedly developed through Sultanate, Mughal and later periods.","The settlement, shrines and qawwali spaces remain active within a dense urban environment.","Main shrine","Marble dome","Courtyard","Latticework","Amir Khusrau's Tomb","Historic settlement","Qawwali spaces"],
  ["lotus-temple","Lotus Temple","Religious and Cultural","The 1980–1986 project transformed undeveloped land into a modern Bahá'í House of Worship.","Water pools and visitor infrastructure frame the completed lotus form.","Original site","Foundation","Lotus petals","Marble cladding","Inauguration","Present temple"],
  ["akshardham-temple","Akshardham Temple","Religious and Cultural","Construction began in the early 2000s and the complex opened in 2005.","Traditional stone craftsmanship produced a large contemporary religious and cultural campus.","Original site","Groundbreaking","Temple construction","Stone carving","Marble and sandstone","Present complex"],
  ["laxminarayan-temple-birla-mandir","Laxminarayan Temple / Birla Mandir","Religious and Cultural","The Birla patronage project developed from 1933 to 1939.","The temple remains active with expanded visitor and shrine facilities.","Original site","Construction","1939 inauguration","Shrines","Present temple"],
  ["iskcon-temple","ISKCON Temple, Delhi","Religious and Cultural","The Achyut Kanvinde-designed temple opened in 1998.","Educational, devotional and exhibition facilities expanded around the shrine.","Original site","Early construction","Architectural development","Shrine interiors","1998 inauguration","Present complex"],
  ["chhatarpur-temple","Chhatarpur Temple","Religious and Cultural","The complex developed over the second half of the twentieth century around Adya Katyayani worship.","The temple expanded into a large modern religious campus.","Original site","Early temple","Main shrine","Historical expansions","Festival scenes","Present complex"],
  ["kalkaji-temple","Kalkaji Temple","Religious and Cultural","Traditional origin accounts are ancient, while surviving structural portions are commonly dated to the eighteenth century.","The shrine developed within a dense modern religious and urban setting.","Earliest surviving structure","Historic architecture","Earlier landscape","Shrine expansion","Navratri gatherings","Present temple"],
  ["national-museum","National Museum","Museums","The 1949 Rashtrapati Bhavan exhibition became a permanent Janpath museum inaugurated in stages.","Gallery arrangements and museum facilities have changed repeatedly.","1949 exhibition","Museum construction","1960 inauguration","Gallery interiors","Archaeological displays","Paintings and sculpture","Present galleries"],
  ["national-gallery-of-modern-art-jaipur-house","National Gallery of Modern Art","Museums","Jaipur House, completed in 1936, became NGMA in 1954 and expanded in 2009.","Its residential rooms became exhibition galleries and a new wing was added.","Jaipur House","Colonial architecture","1954 establishment","Early galleries","Historical artworks","New wing","Present gallery"],
].map(([slug,name,category,summary,transformation, ...subjectNames]) => {
  const parts = subjectNames as unknown as string[];
  const typedCategory = category as ComparisonRecord["category"];
  return {
    slug: slug as string,
    name: name as string,
    category: typedCategory,
    status: "archival_research_in_progress" as ComparisonStatus,
    historicalDate: null,
    presentDate: null,
    summary: summary as string,
    transformation: transformation as string,
    subjects: parts.map((subject) => ({ name: subject, description: `Archival research and comparison alignment pending for ${subject}.` })),
    historical: "THEN imagery is shown where available. Each image is labeled with its source and date when known; comparison viewpoints are not necessarily matched.",
    present: "Present-day photography and viewpoint records are also under research or alignment.",
    surviving: "Key surviving features will be documented after source verification.",
    changed: "Documented architectural and environmental changes will be added without fabricated imagery.",
    restored: "Verified conservation and restoration records will be cited after archival review.",
  } satisfies ComparisonRecord;
});
