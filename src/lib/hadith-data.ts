// Hadith collections via fawazahmed0/hadith-api on jsdelivr.
// Public-domain English translations + Arabic originals.

export type HadithCollection = {
  slug: string;
  name: string;
  arabicName: string;
  description: string;
  englishEdition: string; // e.g. "eng-nawawi"
  arabicEdition: string; // e.g. "ara-nawawi"
  estimatedCount: number;
  cacheable: boolean; // small enough for localStorage
};

export const COLLECTIONS: HadithCollection[] = [
  {
    slug: "nawawi",
    name: "Forty Hadith of Imam An-Nawawi",
    arabicName: "الأربعون النووية",
    description: "42 foundational hadith chosen by Imam An-Nawawi (d. 676 AH).",
    englishEdition: "eng-nawawi",
    arabicEdition: "ara-nawawi",
    estimatedCount: 42,
    cacheable: true,
  },
  {
    slug: "qudsi",
    name: "Forty Hadith Qudsi",
    arabicName: "الأحاديث القدسية",
    description: "Sacred hadith — divine sayings transmitted by the Prophet ﷺ.",
    englishEdition: "eng-qudsi",
    arabicEdition: "ara-qudsi",
    estimatedCount: 40,
    cacheable: true,
  },
  {
    slug: "bukhari",
    name: "Sahih al-Bukhari",
    arabicName: "صحيح البخاري",
    description: "The most authentic collection of hadith, compiled by Imam al-Bukhari.",
    englishEdition: "eng-bukhari",
    arabicEdition: "ara-bukhari",
    estimatedCount: 7563,
    cacheable: false,
  },
  {
    slug: "muslim",
    name: "Sahih Muslim",
    arabicName: "صحيح مسلم",
    description: "Second of the two most authentic collections, by Imam Muslim.",
    englishEdition: "eng-muslim",
    arabicEdition: "ara-muslim",
    estimatedCount: 7563,
    cacheable: false,
  },
  {
    slug: "abudawud",
    name: "Sunan Abu Dawud",
    arabicName: "سنن أبي داود",
    description: "One of the six canonical Sunan collections.",
    englishEdition: "eng-abudawud",
    arabicEdition: "ara-abudawud",
    estimatedCount: 5274,
    cacheable: false,
  },
  {
    slug: "tirmidhi",
    name: "Jami at-Tirmidhi",
    arabicName: "جامع الترمذي",
    description: "Compiled by Imam at-Tirmidhi, includes gradings of hadith strength.",
    englishEdition: "eng-tirmidhi",
    arabicEdition: "ara-tirmidhi",
    estimatedCount: 3956,
    cacheable: false,
  },
  {
    slug: "ibnmajah",
    name: "Sunan Ibn Majah",
    arabicName: "سنن ابن ماجه",
    description: "Sixth of the canonical Sunan collections.",
    englishEdition: "eng-ibnmajah",
    arabicEdition: "ara-ibnmajah",
    estimatedCount: 4341,
    cacheable: false,
  },
  {
    slug: "nasai",
    name: "Sunan an-Nasa'i",
    arabicName: "سنن النسائي",
    description: "Known for its strict standards of authentication.",
    englishEdition: "eng-nasai",
    arabicEdition: "ara-nasai",
    estimatedCount: 5761,
    cacheable: false,
  },
  {
    slug: "malik",
    name: "Muwatta Malik",
    arabicName: "موطأ مالك",
    description: "Earliest written collection of hadith, by Imam Malik.",
    englishEdition: "eng-malik",
    arabicEdition: "ara-malik",
    estimatedCount: 1851,
    cacheable: false,
  },
];

// Collections we'd like to add when public data is available
export const UPCOMING_COLLECTIONS = [
  "Riyad as-Salihin",
  "Bulugh al-Maram",
  "Umdat al-Ahkam",
];

export type HadithRaw = {
  hadithnumber: number;
  arabicnumber?: number;
  text: string;
  grades?: { name: string; grade: string }[];
  reference?: { book: number; hadith: number };
};

export type HadithEdition = {
  metadata: {
    name: string;
    sections?: Record<string, string>;
    section_details?: Record<
      string,
      { hadithnumber_first: number; hadithnumber_last: number }
    >;
  };
  hadiths: HadithRaw[];
};

export type Hadith = {
  number: number;
  arabic: string;
  english: string;
  grades?: string;
  section?: string;
  collectionSlug: string;
  collectionName: string;
};

const ED_CACHE = "qf:hadithed:";

async function fetchEdition(slug: string, cacheable: boolean): Promise<HadithEdition> {
  if (cacheable) {
    const c = (() => {
      try {
        const raw = localStorage.getItem(ED_CACHE + slug);
        return raw ? (JSON.parse(raw) as HadithEdition) : null;
      } catch {
        return null;
      }
    })();
    if (c) return c;
  }
  const res = await fetch(
    `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${slug}.min.json`,
  );
  if (!res.ok) throw new Error("Failed to load hadith edition");
  const data = (await res.json()) as HadithEdition;
  if (cacheable) {
    try {
      localStorage.setItem(ED_CACHE + slug, JSON.stringify(data));
    } catch {
      /* quota */
    }
  }
  return data;
}

export async function fetchCollection(slug: string): Promise<{
  collection: HadithCollection;
  hadiths: Hadith[];
  sections: { id: string; title: string; first: number; last: number }[];
}> {
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  if (!collection) throw new Error("Unknown collection");
  const [en, ar] = await Promise.all([
    fetchEdition(collection.englishEdition, collection.cacheable),
    fetchEdition(collection.arabicEdition, collection.cacheable),
  ]);
  const arMap = new Map(ar.hadiths.map((h) => [h.hadithnumber, h]));
  const sectionsMeta = en.metadata.section_details || {};
  const sectionsTitles = en.metadata.sections || {};
  const sectionList = Object.entries(sectionsMeta)
    .map(([id, d]) => ({
      id,
      title: sectionsTitles[id] || `Book ${id}`,
      first: d.hadithnumber_first,
      last: d.hadithnumber_last,
    }))
    .filter((s) => s.last >= s.first && s.last > 0);

  const hadiths: Hadith[] = en.hadiths.map((h) => {
    const sec = sectionList.find((s) => h.hadithnumber >= s.first && h.hadithnumber <= s.last);
    return {
      number: h.hadithnumber,
      english: h.text,
      arabic: arMap.get(h.hadithnumber)?.text ?? "",
      grades: h.grades?.map((g) => `${g.name}: ${g.grade}`).join(" · "),
      section: sec?.title,
      collectionSlug: collection.slug,
      collectionName: collection.name,
    };
  });
  return { collection, hadiths, sections: sectionList };
}

// Daily hadith — deterministic pick from Nawawi 40 by day-of-year
export function dailyHadithSeed(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now.getTime() - start.getTime()) / 86_400_000);
  return (day % 40) + 1; // 1..40
}
