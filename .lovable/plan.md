# Quran + Hadith Upgrade Plan

Significant feature upgrade. I'll do this in focused passes so each part stays solid.

## 1. Quran reader — make it a real mushaf

Rebuild `src/routes/quran.$surah.tsx` and add supporting libs.

- **Data**: keep AlQuran.cloud as source, but cache per-surah for offline. Add fetch helpers for Juz and page (`fetchJuz`, `fetchPage`). Use the Uthmani Arabic + Saheeh International English editions.
- **Audio recitation**: per-ayah audio from `cdn.islamic.network/quran/audio/128/ar.alafasy/{ayahNumber}.mp3`. Play current ayah, auto-advance, play/pause/stop, highlight active ayah.
- **Bookmarks**: `qf:bookmarks` in localStorage `{surah, ayah, note?, createdAt}`. Star icon per ayah.
- **Last read**: already partially saved — improve to store surah + ayah on scroll (IntersectionObserver on each ayah).
- **Search**: upgrade `/quran` list to also search ayah text — light client-side search across loaded/cached surahs + "go to X:Y" parser (e.g. `2:255`).
- **Juz + Page navigation**: a tab bar on `/quran` with Surah | Juz | Page tabs. Tapping opens that range.
- **Tafsir**: per ayah, expandable "Tafsir" panel. Use AlQuran.cloud `en.jalalayn` edition (Tafsir al-Jalalayn, public domain) for fast static tafsir, with note "Classical: Tafsir al-Jalalayn".
- **Verse actions**: tap an ayah → bottom sheet with: Play, Bookmark, Copy, Tafsir, **Ask AI** (5 actions: Explain / Translate / Tafsir / Related verses / Lessons). Each opens the assistant pre-filled with a structured prompt referencing the ayah.

## 2. Hadith library — real collections

Replace tiny static list with proper book browser.

- **Data source**: use `cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1` (public-domain Hadith JSON API, by-name editions) covering: Nawawi 40, Bulugh al-Maram, Riyad as-Salihin, Bukhari, Muslim, Abu Dawud, Tirmidhi, Ibn Majah, Nasa'i. (Umdat al-Ahkam isn't in this dataset; I'll note that and offer Bulugh al-Maram as the closest fiqh-of-hadith collection, and we can add Umdat from a separate JSON later if you have a source.)
- **Browse**: `/hadith` → list of collections with hadith counts → collection page lists books/chapters → chapter page lists hadiths with Arabic + English, number, grading where available.
- **Search**: client-side search within a loaded collection (substring across Arabic + English).
- **Bookmarks / Favorites**: `qf:hadith-bookmarks` in localStorage.
- **Daily Hadith**: deterministic pick from Nawawi 40 by day-of-year → shown on dashboard and a `/hadith/daily` view.
- **Offline**: cache each loaded collection JSON in localStorage (size-guarded; large collections cached per book/chapter).
- **AI actions per hadith**: Explain / Translate / Benefits / Related / References — opens assistant with the hadith text + reference.

## 3. AI assistant upgrades

`src/routes/api/chat.ts` + `src/routes/assistant.tsx`.

- Strengthen system prompt to enforce 4 sections: **Quran Evidence**, **Hadith Evidence**, **Explanation**, **References**. When scholarly opinions differ, summarize main views + remind user to consult a qualified scholar.
- Support **prefilled prompts** via query param `?q=...` (URL-encoded). Verse and hadith action buttons navigate to `/assistant?q=...&auto=1` to auto-send.
- Mark tafsir/explanations as "Classical tafsir (Ibn Kathir / Jalalayn / Saadi where cited)" vs "modern summary" in the prompt instructions.

## 4. UI / glue

- Dashboard: add Daily Hadith card; "Continue reading" using last-read bookmark.
- New routes: `/quran/juz/$juz`, `/quran/page/$page`, `/hadith/$collection`, `/hadith/$collection/$book`, `/hadith/daily`, `/bookmarks`.
- Small audio player component (sticky bottom bar) on surah page.
- Verse action sheet uses existing shadcn `Drawer`.

## Technical notes

- All new network calls have offline fallback to cached localStorage entry.
- Verse and hadith content can be large; cache with size cap (~5MB / namespace) and LRU eviction.
- Add `react-markdown` for richer AI output rendering (already a common dep — will check before adding).
- Keep all changes within current emerald/gold theme tokens.

## Out of scope this pass

- Full Umdat al-Ahkam (no clean public JSON found yet) — placeholder + note.
- Multiple reciters (single reciter: Mishary Alafasy). Easy to extend later.
- Word-by-word translation.
- Cloud sync (still local-only; structure ready for future Cloud sync).

Shall I proceed?
