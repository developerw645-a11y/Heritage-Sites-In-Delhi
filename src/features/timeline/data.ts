export type TimelinePeriod = {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  description: string;
};

export type TimelineDynasty = {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  description: string;
};

export type TimelineEvent = {
  id: string;
  year: number | null;
  dateLabel: string;
  title: string;
  periodId: string;
  dynasty: string | null;
  ruler: string | null;
  people: readonly string[];
  eventType: "Political" | "Construction" | "Restoration" | "Cultural" | "Independence" | "Colonial";
  summary: string;
  detail: string;
  consequences: string;
  relatedSiteSlugs: readonly string[];
  datePrecision: "documented" | "approximate" | "unknown";
  sources: readonly { name: string; url: string }[];
};

export const timelinePeriods: readonly TimelinePeriod[] = [
  { id: "ancient", name: "Ancient Delhi", startYear: -1000, endYear: 1199, description: "Settlement traditions and early settlements preceding the Delhi Sultanate." },
  { id: "sultanate", name: "Delhi Sultanate", startYear: 1206, endYear: 1526, description: "Mamluk, Khalji, Tughlaq, Sayyid and Lodi rule in Delhi." },
  { id: "mughal", name: "Mughal Delhi", startYear: 1526, endYear: 1857, description: "Mughal urban planning, fortresses, mausoleums and imperial institutions." },
  { id: "late-colonial", name: "Late Mughal and Colonial Delhi", startYear: 1857, endYear: 1911, description: "Colonial transformation after 1857 and the transfer of the imperial capital." },
  { id: "new-delhi", name: "New Delhi and the Independence Movement", startYear: 1911, endYear: 1947, description: "The planning of New Delhi and the political movement toward independence." },
  { id: "independent", name: "Independent India", startYear: 1947, endYear: 2026, description: "Republican Delhi, national institutions and modern religious and cultural landmarks." },
] as const;

export const timelineDynasties: readonly TimelineDynasty[] = [
  { id: "mamluk", name: "Mamluk dynasty", startYear: 1206, endYear: 1290, description: "The dynasty that began Delhi Sultanate rule and initiated the Qutb Minar complex." },
  { id: "khalji", name: "Khalji dynasty", startYear: 1290, endYear: 1320, description: "Rule associated with Alai Darwaza, Siri and major early-Sultanate projects." },
  { id: "tughlaq", name: "Tughlaq dynasty", startYear: 1320, endYear: 1413, description: "Created Tughlaqabad and later Firozabad and associated infrastructure." },
  { id: "sayyid", name: "Sayyid dynasty", startYear: 1414, endYear: 1451, description: "A short Sultanate period preserving funerary architecture in Mehrauli and Lodhi-era Delhi." },
  { id: "lodi", name: "Lodi dynasty", startYear: 1451, endYear: 1526, description: "Sultanate rulers associated with garden tombs, Lodhi monuments and forts." },
  { id: "sur", name: "Sur dynasty", startYear: 1540, endYear: 1555, description: "Sher Shah Suri rebuilt and fortified much of the visible Purana Qila." },
  { id: "mughal", name: "Mughal dynasty", startYear: 1526, endYear: 1857, description: "Imperial Delhi's fortresses, mosques, gardens and royal memorials." },
  { id: "british", name: "British colonial administration", startYear: 1858, endYear: 1947, description: "Governed Delhi after 1857 and developed New Delhi as the imperial capital." },
  { id: "independent", name: "Independent India", startYear: 1947, endYear: 2026, description: "Republican institutions, national memorials and modern heritage development." },
] as const;

const monument = (
  id: string,
  year: number | null,
  dateLabel: string,
  title: string,
  periodId: string,
  dynasty: string | null,
  ruler: string | null,
  summary: string,
  detail: string,
  siteSlug: string,
  precision: "documented" | "approximate" | "unknown" = "documented",
  people: readonly string[] = [],
): TimelineEvent => ({
  id,
  year,
  dateLabel,
  title,
  periodId,
  dynasty,
  ruler,
  people,
  eventType: "Construction",
  summary,
  detail,
  consequences: "The monument became part of Delhi's evolving architectural and public-heritage landscape.",
  relatedSiteSlugs: [siteSlug],
  datePrecision: precision,
  sources: [
    { name: "Archaeological Survey of India", url: "https://asi.nic.in/" },
    { name: "Incredible India", url: "https://www.incredibleindia.gov.in/" },
  ],
});

export const timelineEvents: readonly TimelineEvent[] = [
  { id:"indraprastha-tradition", year:null, dateLabel:"Ancient period; date uncertain", title:"Ancient settlement traditions around Delhi", periodId:"ancient", dynasty:null, ruler:null, people:["Traditional Pandava history"], eventType:"Cultural", summary:"Delhi is associated with ancient settlement traditions and later archaeological evidence, but the historicity of legendary identifications remains distinct from archaeological dating.", detail:"The Mahabharata association is important to cultural memory, but it should not be presented as proven archaeological evidence for a specific fort or city.", consequences:"Ancient traditions became part of Delhi's layered cultural identity.", relatedSiteSlugs:["purana-qila"], datePrecision:"unknown", sources:[{name:"Archaeological Survey of India",url:"https://asi.nic.in/"},{name:"IGNCA",url:"https://ignca.gov.in/"}]},
  monument("qutub-minar-construction",1199,"1199 CE","Construction begins at Qutub Minar Complex","sultanate","Mamluk dynasty","Qutb al-Din Aibak","Qutb al-Din Aibak began the complex and Qutub Minar around 1199 CE.","The first storey was completed by Aibak; Iltutmish later added three more storeys.","qutub-minar","documented",["Qutb al-Din Aibak","Iltutmish"]),
  monument("tughlaqabad-construction",1321,"1321 CE","Tughlaqabad Fort is founded","sultanate","Tughlaq dynasty","Ghiyas-ud-din Tughlaq","Ghiyas-ud-din Tughlaq began the fortified capital of Tughlaqabad.","The fort demonstrates the military and defensive priorities of early Tughlaq rule.","tughlaqabad-fort","documented",["Ghiyas-ud-din Tughlaq"]),
  monument("hauz-khas-construction",1296,"Late 13th–early 14th century","Hauz-i-Alai reservoir is created","sultanate","Khalji dynasty","Alauddin Khalji","The royal tank was created to supply water to the city of Siri.","Firoz Shah Tughlaq later restored the reservoir and developed the surrounding complex.","hauz-khas-complex","approximate",["Alauddin Khalji","Firoz Shah Tughlaq"]),
  monument("feroz-shah-kotla-construction",1354,"Around 1354 CE","Feroz Shah Kotla is founded","sultanate","Tughlaq dynasty","Firoz Shah Tughlaq","Firoz Shah Tughlaq founded Firozabad and made Kotla his royal citadel.","The site preserves Tughlaq infrastructure and a transported Ashokan pillar.","feroz-shah-kotla","documented",["Firoz Shah Tughlaq"]),
  monument("lodhi-garden-tomb",1444,"Around 1444 CE","Tomb of Muhammad Shah is built","sultanate","Sayyid dynasty","Muhammad Shah Sayyid","The octagonal tomb commemorates Sultan Muhammad Shah.","It anchors the funerary landscape later enclosed by Lodhi Garden.","lodhi-garden","approximate",["Muhammad Shah Sayyid"]),
  monument("lodhi-garden-sikandar",1517,"1517–1518 CE","Tomb of Sikandar Lodi is built","sultanate","Lodi dynasty","Sikandar Lodi","Sikandar Lodi's son Ibrahim Lodi commissioned the tomb after his father's death.","The tomb and its fortified garden remain a major Lodi-period monument.","lodhi-garden","documented",["Sikandar Lodi","Ibrahim Lodi"]),
  monument("purana-qila-construction",1533,"1533–1545 CE","Dinpanah and Purana Qila develop","mughal","Sur and Mughal","Humayun and Sher Shah Suri","Humayun established Dinpanah; Sher Shah Suri rebuilt much of the visible fortification.","The fort became a major site linking Sultanate and Mughal urban traditions.","purana-qila","documented",["Humayun","Sher Shah Suri"]),
  monument("humayun-tomb-construction",1565,"1565–1570 CE","Humayun's Tomb is built","mughal","Mughal dynasty","Humayun","Bega Begum commissioned the mausoleum for Emperor Humayun.","The complex influenced later Mughal garden-tomb architecture.","humayun-s-tomb","documented",["Bega Begum","Humayun","Mirak Mirza Ghiyas"]),
  monument("agrasen-baoli-construction",1400,"14th–15th century surviving form","Agrasen ki Baoli is rebuilt or renovated","sultanate","Lodi or late Sultanate","Patron unknown","The present stepwell is commonly associated with medieval rebuilding or renovation.","Traditional Agrasen association remains a legend rather than a documented patron record.","agrasen-ki-baoli","approximate"),
  monument("mehrauli-park-landscape",1000,"10th–19th century layered landscape","Mehrauli Archaeological Park develops","sultanate","Multiple dynasties","Multiple rulers","The Mehrauli landscape accumulated tombs, mosques and civic remains across many dynasties.","It preserves one of Delhi's longest visible sequences of urban heritage.","mehrauli-archaeological-park","unknown"),
  monument("jantar-mantar-construction",1724,"1724 CE","Delhi Jantar Mantar is built","mughal","Mughal-era Rajput scientific patronage","Sawai Jai Singh II","Jai Singh II established the Delhi observatory for astronomical calculation.","The observatory became a scientific institution outside European colonial science.","jantar-mantar","documented",["Sawai Jai Singh II"]),
  monument("jama-masjid-construction",1650,"1650–1656 CE","Jama Masjid is built","mughal","Mughal dynasty","Shah Jahan","Shah Jahan commissioned Masjid-i-Jahan-Numa for Shahjahanabad.","It became the principal congregational mosque of the Mughal capital.","jama-masjid","documented",["Shah Jahan"]),
  monument("red-fort-construction",1639,"1639–1648 CE","Red Fort is built","mughal","Mughal dynasty","Shah Jahan","Shah Jahan built the palace-fortress of Shahjahanabad.","The fort became Mughal Delhi's principal imperial residence and later an independence symbol.","red-fort","documented",["Shah Jahan"]),
  monument("chandni-chowk-construction",1639,"1639 onwards","Shahjahanabad and Chandni Chowk develop","mughal","Mughal dynasty","Shah Jahan","Shahjahanabad was founded around the Red Fort and developed as an imperial city.","Chandni Chowk became a major commercial and ceremonial street.","chandni-chowk-and-shahjahanabad","documented",["Shah Jahan","Jahanara Begum"]),
  monument("fatehpuri-masjid-construction",1650,"1650 CE","Fatehpuri Masjid is built","mughal","Mughal dynasty","Fatehpuri Begum","Fatehpuri Begum built the western-end mosque of Chandni Chowk.","The mosque survived confiscation after 1857 and was restored in 1877.","fatehpuri-masjid","documented",["Fatehpuri Begum"]),
  monument("safdarjung-tomb-construction",1753,"1753–1754 CE","Safdarjung's Tomb is built","mughal","Late Mughal period","Shuja-ud-Daula","Shuja-ud-Daula commissioned the mausoleum for Safdarjung.","It became one of the last major Mughal garden tombs.","safdarjung-s-tomb","documented",["Safdarjung","Shuja-ud-Daula"]),
  monument("kashmere-gate-construction",1650,"17th century","Kashmere Gate is built","mughal","Mughal dynasty","Shah Jahan","The northern gate was incorporated into Shahjahanabad's defensive system.","It later became a major location in the 1857 uprising.","kashmere-gate","approximate",["Shah Jahan"]),
  monument("kashmere-gate-1857",1857,"September 1857","Kashmere Gate is attacked during the 1857 uprising","late-colonial","British colonial administration","British forces","The gate was heavily damaged during the British capture of Delhi.","Its ruins became part of Delhi's colonial and post-uprising history.","kashmere-gate","documented"),
  monument("ghalib-haveli-period",1865,"Approximately 1865–1869","Ghalib resides in his final Delhi home","mughal","Late Mughal / early colonial","Mirza Ghalib","Ghalib stayed in the Ballimaran residence during the final years of his life.","The building later became a literary memorial.","ghalibs-haveli","approximate",["Mirza Ghalib"]),
  monument("india-gate-construction",1921,"1921–1931","India Gate is constructed","new-delhi","British colonial administration","Sir Edwin Lutyens","India Gate commemorates Indian soldiers who died in British Indian Army service.","It became a major national memorial and Central Vista landmark.","india-gate","documented",["Edwin Lutyens"]),
  monument("rashtrapati-bhavan-construction",1912,"1912–1929","Rashtrapati Bhavan is constructed","new-delhi","British colonial administration","British Indian administration","The Viceroy's House was built as the principal British imperial residence.","It became independent India's presidential residence.","rashtrapati-bhavan","documented",["Edwin Lutyens","Herbert Baker"]),
  monument("parliament-house-construction",1921,"1921–1927","Old Parliament House is constructed","new-delhi","British colonial administration","British Indian administration","The Council House was built for India's central legislative institutions.","It later housed the Constituent Assembly and independent Indian Parliament.","old-parliament-house-samvidhan-sadan","documented",["Edwin Lutyens","Herbert Baker"]),
  monument("connaught-place-construction",1929,"1929–1934","Connaught Place is developed","new-delhi","British colonial administration","British New Delhi authorities","The circular commercial centre was planned for the new imperial capital.","It remained a major commercial district after independence.","connaught-place","documented",["Robert Tor Russell"]),
  monument("raj-ghat-memorial",1948,"31 January 1948","Raj Ghat becomes Gandhi's memorial","independent","Independent India","Mahatma Gandhi","Raj Ghat marks the site of Gandhi's cremation.","It became a principal place of national remembrance.","raj-ghat","documented",["Mahatma Gandhi"]),
  monument("gandhi-smriti-building",1928,"1928; memorial opened 1973","Birla House is built and later converted","new-delhi","British colonial / Independent India","Birla family","Birla House was built in 1928 and Gandhi stayed there in 1947–1948.","It became Gandhi Smriti after his assassination.","gandhi-smriti","documented",["Mahatma Gandhi","Ghanshyam Das Birla"]),
  monument("national-war-memorial-construction",2019,"Inaugurated 25 February 2019","National War Memorial is inaugurated","independent","Independent India","Indian government","The memorial commemorates independent India's armed forces personnel.","It complements India Gate with post-independence military remembrance.","national-war-memorial","documented"),
  monument("teen-murti-construction",1929,"1929–1930","Teen Murti Bhavan is built","new-delhi","British colonial administration","British Indian Army","The building was constructed as the Commander-in-Chief's residence.","It later became Jawaharlal Nehru's residence and memorial.","teen-murti-bhavan-pradhanmantri-sangrahalaya","documented",["Jawaharlal Nehru"]),
  monument("st-james-church-construction",1826,"1826–1836","St. James' Church is constructed","late-colonial","British colonial administration","James Skinner","James Skinner commissioned the church after his 1800 vow.","It became an important colonial-era church and family memorial.","st-james-church","documented",["James Skinner"]),
  monument("cathedral-redemption-construction",1927,"1927–1931","Cathedral Church of the Redemption is built","new-delhi","British colonial administration","Anglican community","The cathedral was built for New Delhi's Anglican Christian community.","It remains part of the Central Vista religious landscape.","cathedral-church-of-the-redemption","documented",["Henry A. N. Medd"]),
  monument("bangla-sahib-shrine",1783,"1783 CE","Bangla Sahib shrine is established","mughal","Late Mughal period","Sardar Baghel Singh","Baghel Singh established a shrine at the Jaisinghpura palace site associated with Guru Har Krishan.","The present gurudwara developed from this shrine.","gurudwara-bangla-sahib","documented",["Guru Har Krishan","Sardar Baghel Singh"]),
  monument("sis-ganj-shrine",1783,"1783 CE","Sis Ganj Sahib shrine is established","mughal","Late Mughal period","Sardar Baghel Singh","The shrine preserves the traditional execution site of Guru Tegh Bahadur.","It became a major Sikh memorial and place of worship.","gurudwara-sis-ganj-sahib","documented",["Guru Tegh Bahadur","Sardar Baghel Singh"]),
  monument("rakab-ganj-shrine",1783,"1783 CE","Rakab Ganj Sahib is established","mughal","Late Mughal period","Sardar Baghel Singh","The shrine marks the Sikh tradition surrounding Guru Tegh Bahadur's cremation.","It preserves the story of Bhai Lakhi Shah Banjara.","gurudwara-rakab-ganj-sahib","documented",["Guru Tegh Bahadur","Bhai Lakhi Shah Banjara"]),
  monument("nizamuddin-dargah",1324,"1324–1325 CE","Nizamuddin Dargah shrine begins","sultanate","Tughlaq dynasty","Hazrat Nizamuddin Auliya","The shrine developed around the tomb of Nizamuddin Auliya.","It remains a living Sufi centre and qawwali venue.","hazrat-nizamuddin-dargah","documented",["Nizamuddin Auliya","Amir Khusrau"]),
  monument("lotus-temple-construction",1980,"1980–1986","Lotus Temple is built","independent","Independent India","Bahá'í community","Fariborz Sahba designed the Bahá'í House of Worship.","It opened in 1986 as a place of prayer open to all faiths.","lotus-temple","documented",["Fariborz Sahba"]),
  monument("akshardham-construction",2005,"Inaugurated 6 November 2005","Akshardham is inaugurated","independent","Independent India","BAPS and Pramukh Swami Maharaj","The complex was developed as a contemporary Hindu temple and cultural complex.","It presents Swaminarayan tradition through architecture and exhibitions.","akshardham-temple","documented",["Pramukh Swami Maharaj"]),
  monument("birla-mandir-construction",1933,"1933–1939","Laxminarayan Temple is constructed","new-delhi","British colonial / independent-era opening","Birla family","The Birla family commissioned the temple to Lakshmi and Narayana.","Mahatma Gandhi inaugurated it on an inclusive-entry condition.","laxminarayan-temple-birla-mandir","documented",["Mahatma Gandhi"]),
  monument("iskcon-temple-construction",1998,"Inaugurated 5 April 1998","ISKCON Temple is inaugurated","independent","Independent India","ISKCON","Achyut Kanvinde designed the East of Kailash temple.","It became a major Krishna devotional and educational centre.","iskcon-temple","documented",["A. C. Bhaktivedanta Swami Prabhupada","Achyut Kanvinde"]),
  monument("chhatarpur-temple-development",1970,"Second half of 20th century","Chhatarpur Temple complex develops","independent","Independent India","Baba Sant Nagpal Ji Maharaj","The complex developed as a major Shakti worship centre.","It became especially significant during Navratri.","chhatarpur-temple","approximate",["Baba Sant Nagpal Ji Maharaj"]),
  monument("kalkaji-temple-construction",1764,"Around 1764","The present Kalkaji Temple structure is documented","mughal","Late Mughal period","Traditional patronage","The oldest surviving structural portions are generally dated to the eighteenth century.","Ancient origin stories remain religious tradition rather than archaeological dating.","kalkaji-temple","approximate"),
  monument("national-museum-inauguration",1949,"15 August 1949","National Museum is inaugurated","independent","Independent India","Government of India","The museum was established after independence to preserve India's cultural collections.","Its present building was inaugurated in stages from 1960.","national-museum","documented"),
  monument("ngma-inauguration",1954,"29 March 1954","National Gallery of Modern Art opens","independent","Independent India","Government of India","The gallery opened in Jaipur House to preserve and present modern Indian art.","It expanded in 2009 with a new exhibition wing.","national-gallery-of-modern-art-jaipur-house","documented"),
] as const;

export function searchTimelineEvents(query: string, periodId: string, dynasty: string, eventType: string) {
  const normalized = query.trim().toLowerCase();
  return timelineEvents.filter((event) => {
    const matchesPeriod = periodId === "all" || event.periodId === periodId;
    const matchesDynasty = dynasty === "all" || event.dynasty?.toLowerCase().includes(dynasty.toLowerCase());
    const matchesType = eventType === "all" || event.eventType === eventType;
    const searchable = [event.title,event.dateLabel,event.summary,event.detail,event.ruler,event.dynasty,...event.people,...event.relatedSiteSlugs].join(" ").toLowerCase();
    return matchesPeriod && matchesDynasty && matchesType && (!normalized || searchable.includes(normalized));
  });
}
