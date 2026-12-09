export type HeritageQuestion = {
  question: string;
  options: readonly string[];
  answerIndex: number;
  explanation: string;
  sources: readonly string[];
};

export type HeritageChallenge = {
  id: string;
  title: string;
  description: string;
  questions: readonly HeritageQuestion[];
};

export const heritageChallenge: HeritageChallenge = {
  id: "delhi-heritage-foundations",
  title: "Delhi Heritage Foundations",
  description: "Core Delhi landmarks, patrons, dates, and heritage facts.",
  questions: [
    {
      question: "Who commissioned Humayun's Tomb?",
      options: [
        "Empress Bega Begum",
        "Emperor Akbar",
        "Mirak Mirza Ghiyas",
        "Shuja-ud-Daula",
      ],
      answerIndex: 0,
      explanation:
        "Bega Begum commissioned the mausoleum for Emperor Humayun after his death.",
      sources: ["Archaeological Survey of India", "UNESCO"],
    },
    {
      question: "Who began construction of Qutb Minar?",
      options: [
        "Iltutmish",
        "Qutb al-Din Aibak",
        "Alauddin Khalji",
        "Firoz Shah Tughlaq",
      ],
      answerIndex: 1,
      explanation:
        "Qutb al-Din Aibak began construction around 1199 CE; Iltutmish added storeys.",
      sources: ["Archaeological Survey of India", "UNESCO World Heritage Centre"],
    },
    {
      question: "Which landmark was built by Shah Jahan as a palace-fortress?",
      options: ["Purana Qila", "Red Fort", "Tughlaqabad Fort", "Salimgarh Fort"],
      answerIndex: 1,
      explanation:
        "Shah Jahan built the Red Fort as the palace-fortress of Shahjahanabad.",
      sources: ["Archaeological Survey of India", "UNESCO World Heritage Centre"],
    },
    {
      question: "What was Jantar Mantar built to improve?",
      options: [
        "Water storage",
        "Celestial measurements and astronomical tables",
        "Fortification planning",
        "Calendar painting",
      ],
      answerIndex: 1,
      explanation:
        "Jai Singh II built masonry instruments for celestial measurements and astronomical tables.",
      sources: ["Incredible India", "IGNCA"],
    },
    {
      question: "For whom was Safdarjung's Tomb commissioned?",
      options: ["Safdarjung", "Humayun", "Shah Jahan", "Iltutmish"],
      answerIndex: 0,
      explanation:
        "Shuja-ud-Daula commissioned the mausoleum for his father Safdarjung.",
      sources: ["New Delhi Municipal Council"],
    },
    {
      question: "Who helped develop Chandni Chowk as a commercial and ceremonial street?",
      options: ["Jahanara Begum", "Mumtaz Mahal", "Fatehpuri Begum", "Nur Jahan"],
      answerIndex: 0,
      explanation:
        "Jahanara Begum helped develop Chandni Chowk within Shahjahanabad.",
      sources: ["Shahjahanabad Redevelopment Corporation"],
    },
    {
      question: "Who built Fatehpuri Masjid at the western end of Chandni Chowk?",
      options: ["Jahanara Begum", "Fatehpuri Begum", "Bega Begum", "Mumtaz Mahal"],
      answerIndex: 1,
      explanation:
        "Fatehpuri Begum built the mosque in 1650 CE.",
      sources: ["Shahjahanabad Redevelopment Corporation", "NMMA"],
    },
    {
      question: "Which event heavily damaged Kashmere Gate?",
      options: ["The 1857 conflict", "The 1947 Partition", "The 1739 invasion", "The 1911 capital move"],
      answerIndex: 0,
      explanation:
        "Kashmere Gate was heavily damaged during the 1857 conflict.",
      sources: ["Delhi Tourism", "IGNCA"],
    },
    {
      question: "Who designed India Gate?",
      options: ["Henry Medd", "Sir Edwin Lutyens", "Achyut Kanvinde", "Fariborz Sahba"],
      answerIndex: 1,
      explanation:
        "Sir Edwin Lutyens designed India Gate as a memorial to Indian soldiers.",
      sources: ["Delhi District Administration", "National War Memorial"],
    },
    {
      question: "What was Rashtrapati Bhavan originally called?",
      options: ["Council House", "Viceroy's House", "King's House", "Government House"],
      answerIndex: 1,
      explanation:
        "It was built as Viceroy's House and later became the official residence of India's President.",
      sources: ["Official Rashtrapati Bhavan website", "Delhi Tourism"],
    },
    {
      question: "What was the Old Parliament House designed as?",
      options: ["Council House", "Viceroy's House", "Supreme Court", "Central Secretariat"],
      answerIndex: 0,
      explanation:
        "The circular building was designed as the Council House before becoming India's Parliament.",
      sources: ["Parliament of India", "Ministry of Parliamentary Affairs"],
    },
    {
      question: "What was Connaught Place developed to be?",
      options: [
        "A circular commercial district",
        "A royal burial garden",
        "A fortified palace",
        "An astronomical observatory",
      ],
      answerIndex: 0,
      explanation:
        "Connaught Place was developed as New Delhi's principal circular commercial district.",
      sources: ["World Monuments Fund"],
    },
    {
      question: "What does Raj Ghat mark?",
      options: [
        "Mahatma Gandhi's cremation site",
        "The site of the Constituent Assembly",
        "The foundation of Shahjahanabad",
        "An ancient observatory",
      ],
      answerIndex: 0,
      explanation:
        "Raj Ghat marks Mahatma Gandhi's cremation site after his assassination in 1948.",
      sources: ["Raj Ghat Samadhi Committee", "Incredible India"],
    },
    {
      question: "When was the National War Memorial inaugurated?",
      options: ["1948", "1971", "2005", "2019"],
      answerIndex: 3,
      explanation:
        "The National War Memorial was inaugurated on 25 February 2019.",
      sources: ["National War Memorial", "Government of India"],
    },
    {
      question: "What was Teen Murti Bhavan before it became Jawaharlal Nehru's official home?",
      options: [
        "The Commander-in-Chief's residence",
        "A royal Mughal residence",
        "The Council House",
        "A railway headquarters",
      ],
      answerIndex: 0,
      explanation:
        "The building was first used as the Commander-in-Chief's residence.",
      sources: ["Nehru Heritage Portal", "Pradhanmantri Sangrahalaya"],
    },
    {
      question: "Who commissioned St. James' Church?",
      options: ["Colonel James Skinner", "Sir Edwin Lutyens", "Henry Medd", "Firoz Shah Tughlaq"],
      answerIndex: 0,
      explanation:
        "Colonel James Skinner commissioned the church after a vow made following a serious battle injury.",
      sources: ["St. James' Church official history", "NMMA"],
    },
    {
      question: "Who established the Bangla Sahib shrine in 1783?",
      options: ["Guru Har Krishan", "Sardar Baghel Singh", "Guru Tegh Bahadur", "Maharaja Jai Singh"],
      answerIndex: 1,
      explanation:
        "Sardar Baghel Singh established the shrine in 1783, commemorating Guru Har Krishan's visit.",
      sources: ["Incredible India", "National Mission on Monuments and Antiquities"],
    },
    {
      question: "Which event is commemorated at Gurudwara Sis Ganj Sahib?",
      options: [
        "Guru Tegh Bahadur's martyrdom",
        "Guru Har Krishan's visit",
        "The founding of Shahjahanabad",
        "The establishment of the Delhi Sultanate",
      ],
      answerIndex: 0,
      explanation:
        "The shrine stands at the traditional execution site of Guru Tegh Bahadur.",
      sources: ["National Mission on Monuments and Antiquities"],
    },
    {
      question: "How many marble petals form the Lotus Temple's design?",
      options: ["9", "18", "27", "36"],
      answerIndex: 2,
      explanation:
        "The lotus-inspired design uses 27 marble-clad petals and nine entrances.",
      sources: ["Official Bahá'í House of Worship", "Incredible India"],
    },
    {
      question: "When was Akshardham in Delhi inaugurated?",
      options: ["1998", "2001", "2005", "2019"],
      answerIndex: 2,
      explanation:
        "The Akshardham complex was inaugurated on 6 November 2005.",
      sources: ["Government of Delhi", "BAPS", "Akshardham official timeline"],
    },
  ],
};
