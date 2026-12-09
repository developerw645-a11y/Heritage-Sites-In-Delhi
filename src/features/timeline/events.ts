export type TimelineEvent = {
  id: string;
  period: "Early 13th century" | "14th century";
  dateLabel: string;
  title: string;
  summary: string;
  relatedSiteSlug: string;
  relatedSiteName: string;
  sourceName: string;
  sourceUrl: string;
  datePrecision: "approximate" | "documented";
};

const unescoSource = {
  sourceName: "UNESCO World Heritage Centre",
  sourceUrl: "https://whc.unesco.org/en/list/233/",
};

export const verifiedTimelineEvents: readonly TimelineEvent[] = [
  {
    id: "qutb-minar-construction",
    period: "Early 13th century",
    dateLabel: "Early 13th century",
    title: "Qutb Minar is built",
    summary:
      "UNESCO dates the 72.5-metre tower to the early 13th century. The date is approximate; this entry does not assign an unverified founder or exact construction year.",
    relatedSiteSlug: "qutub-minar",
    relatedSiteName: "Qutb Minar and its Monuments",
    ...unescoSource,
    datePrecision: "approximate",
  },
  {
    id: "alai-darwaza-construction",
    period: "14th century",
    dateLabel: "1311",
    title: "Alai-Darwaza Gate is built",
    summary:
      "UNESCO identifies the Alai-Darwaza Gate, built in 1311, as part of the wider Qutb Minar property.",
    relatedSiteSlug: "qutub-minar",
    relatedSiteName: "Qutb Minar and its Monuments",
    ...unescoSource,
    datePrecision: "documented",
  },
] as const;

export const verifiedTimelinePeriods = [
  "All verified events",
  "Early 13th century",
  "14th century",
] as const;
