import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, Play, Bookmark, BookmarkCheck, Copy, Sparkles, BookOpen } from "lucide-react";
import { fetchTafsir, type Ayah } from "@/lib/quran-data";
import {
  useVerseBookmarks,
  toggleVerseBookmark,
  isVerseBookmarked,
} from "@/lib/bookmarks";
import { SURAHS } from "@/lib/quran-data";

type Props = {
  ayah: Ayah | null;
  onClose: () => void;
  onPlay: (a: Ayah) => void;
};

const AI_ACTIONS: { label: string; prompt: (s: number, a: number, en: string) => string }[] = [
  {
    label: "Explain this verse",
    prompt: (s, a, en) =>
      `Explain Quran ${s}:${a} in simple, accessible language. The verse (Saheeh Intl.): "${en}". Cover meaning, context (asbab an-nuzul if known), and key lessons. Use classical tafsir (Ibn Kathir, Sa'di, Jalalayn) where relevant and label any modern summary clearly.`,
  },
  {
    label: "Translate this verse",
    prompt: (s, a, en) =>
      `Provide an accurate English translation and a word-by-word rendering of Quran ${s}:${a}. For reference, Saheeh International translates it as: "${en}".`,
  },
  {
    label: "Tafsir",
    prompt: (s, a) =>
      `Give the classical tafsir of Quran ${s}:${a} drawing primarily from Tafsir Ibn Kathir, with brief notes from Tafsir as-Sa'di and Tafsir al-Jalalayn where they add insight. Cite each source.`,
  },
  {
    label: "Related verses",
    prompt: (s, a) =>
      `List 4-6 verses of the Quran related to Quran ${s}:${a} in theme or wording. Give the reference and brief English meaning for each.`,
  },
  {
    label: "Lessons from this verse",
    prompt: (s, a, en) =>
      `Extract 5 practical lessons a Muslim can apply today from Quran ${s}:${a} ("${en}"). Ground each lesson in classical scholarship and provide a brief reference.`,
  },
];

export function AyahSheet({ ayah, onClose, onPlay }: Props) {
  const [tafsir, setTafsir] = useState<string | null>(null);
  const [loadingTafsir, setLoadingTafsir] = useState(false);
  const [tafsirError, setTafsirError] = useState(false);
  const [bookmarks, setBookmarks] = useVerseBookmarks();

  useEffect(() => {
    setTafsir(null);
    setTafsirError(false);
  }, [ayah?.surah, ayah?.numberInSurah]);

  if (!ayah) return null;
  const surahMeta = SURAHS.find((s) => s.number === ayah.surah);
  const bookmarked = isVerseBookmarked(bookmarks, ayah.surah, ayah.numberInSurah);

  function loadTafsir() {
    if (!ayah) return;
    setLoadingTafsir(true);
    fetchTafsir(ayah.surah, ayah.numberInSurah)
      .then(setTafsir)
      .catch(() => setTafsirError(true))
      .finally(() => setLoadingTafsir(false));
  }

  function copy() {
    if (!ayah) return;
    const text = `${ayah.arabic}\n\n"${ayah.english}"\n— Quran ${ayah.surah}:${ayah.numberInSurah}`;
    void navigator.clipboard?.writeText(text);
  }

  function toggleBookmark() {
    if (!ayah) return;
    setBookmarks((b) =>
      toggleVerseBookmark(b, {
        surah: ayah.surah,
        ayah: ayah.numberInSurah,
        arabic: ayah.arabic,
        english: ayah.english,
      }),
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end" role="dialog" aria-modal="true">
      <button className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-md mx-auto bg-card rounded-t-3xl border-t border-border max-h-[88vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200">
        <div className="sticky top-0 bg-card border-b border-border px-5 py-3 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {surahMeta?.englishName} · {ayah.surah}:{ayah.numberInSurah}
            </p>
            <p className="arabic text-base text-primary mt-0.5">{surahMeta?.name}</p>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 grid place-items-center rounded-full hover:bg-accent"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          <div className="rounded-2xl bg-muted/40 p-4">
            <p className="arabic text-xl leading-loose">{ayah.arabic}</p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">"{ayah.english}"</p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <ToolBtn icon={Play} label="Play" onClick={() => onPlay(ayah)} />
            <ToolBtn
              icon={bookmarked ? BookmarkCheck : Bookmark}
              label={bookmarked ? "Saved" : "Save"}
              onClick={toggleBookmark}
              active={bookmarked}
            />
            <ToolBtn icon={Copy} label="Copy" onClick={copy} />
            <ToolBtn icon={BookOpen} label="Tafsir" onClick={loadTafsir} />
          </div>

          {(loadingTafsir || tafsir || tafsirError) && (
            <div className="rounded-2xl border border-border p-4 text-sm leading-relaxed">
              <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
                Classical Tafsir · al-Jalalayn
              </p>
              {loadingTafsir && <p className="text-muted-foreground">Loading…</p>}
              {tafsirError && (
                <p className="text-muted-foreground">Couldn't load tafsir. Check your connection.</p>
              )}
              {tafsir && <p>{tafsir}</p>}
            </div>
          )}

          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Ask the AI assistant
            </p>
            <div className="grid gap-2">
              {AI_ACTIONS.map((act) => (
                <Link
                  key={act.label}
                  to="/assistant"
                  search={{ q: act.prompt(ayah.surah, ayah.numberInSurah, ayah.english), auto: 1 }}
                  onClick={onClose}
                  className="text-left text-sm rounded-xl border border-border bg-background px-4 py-2.5 active:bg-accent flex items-center justify-between"
                >
                  <span>{act.label}</span>
                  <span className="text-muted-foreground">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolBtn({
  icon: Icon,
  label,
  onClick,
  active,
}: {
  icon: typeof Play;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border border-border bg-background text-xs active:scale-95 transition ${
        active ? "text-primary border-primary/40 bg-primary/5" : ""
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
