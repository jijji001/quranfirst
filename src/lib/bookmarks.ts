import { useLocal } from "./storage";

export type VerseBookmark = {
  surah: number;
  ayah: number;
  arabic?: string;
  english?: string;
  createdAt: string;
};

export type HadithBookmark = {
  collectionSlug: string;
  collectionName: string;
  number: number;
  text: string;
  createdAt: string;
};

const KEY_VERSE = "qf:bookmarks:verse";
const KEY_HADITH = "qf:bookmarks:hadith";

export function useVerseBookmarks() {
  return useLocal<VerseBookmark[]>(KEY_VERSE, []);
}
export function useHadithBookmarks() {
  return useLocal<HadithBookmark[]>(KEY_HADITH, []);
}

export function toggleVerseBookmark(
  list: VerseBookmark[],
  bm: Omit<VerseBookmark, "createdAt">,
): VerseBookmark[] {
  const exists = list.find((b) => b.surah === bm.surah && b.ayah === bm.ayah);
  if (exists) return list.filter((b) => !(b.surah === bm.surah && b.ayah === bm.ayah));
  return [{ ...bm, createdAt: new Date().toISOString() }, ...list];
}

export function isVerseBookmarked(list: VerseBookmark[], surah: number, ayah: number) {
  return list.some((b) => b.surah === surah && b.ayah === ayah);
}

export function toggleHadithBookmark(
  list: HadithBookmark[],
  bm: Omit<HadithBookmark, "createdAt">,
): HadithBookmark[] {
  const exists = list.find(
    (b) => b.collectionSlug === bm.collectionSlug && b.number === bm.number,
  );
  if (exists)
    return list.filter(
      (b) => !(b.collectionSlug === bm.collectionSlug && b.number === bm.number),
    );
  return [{ ...bm, createdAt: new Date().toISOString() }, ...list];
}

export function isHadithBookmarked(list: HadithBookmark[], slug: string, num: number) {
  return list.some((b) => b.collectionSlug === slug && b.number === num);
}
