import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useMemo, useEffect } from "react";
import { SURAHS, parseRef, searchQuran, type SearchHit } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLastSurah } from "@/lib/storage";
import { useVerseBookmarks } from "@/lib/bookmarks";
import { Search, BookOpen, Bookmark, Loader2 } from "lucide-react";

export const Route = createFileRoute("/quran/")({
  head: () => ({
    meta: [
      { title: "Quran Reader — Quran First" },
      {
        name: "description",
        content:
          "Read all 114 surahs in Arabic with English translation, audio, tafsir, bookmarks, and Juz/Page navigation.",
      },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <QuranBrowser />
      </AppShell>
    </OnboardingGate>
  ),
});

type Tab = "surah" | "juz" | "hizb" | "page";

function QuranBrowser() {
  const [tab, setTab] = useState<Tab>("surah");
  const [q, setQ] = useState("");
  const [lastSurah] = useLastSurah();
  const [bookmarks] = useVerseBookmarks();
  const navigate = useNavigate();
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  const [searching, setSearching] = useState(false);

  const ref = parseRef(q);
  const term = q.trim();
  const isKeyword = !ref && term.length >= 3 && !/^\d+$/.test(term);

  // Debounced keyword search (Arabic verses are searched against Saheeh English)
  useEffect(() => {
    if (!isKeyword) {
      setHits(null);
      return;
    }
    setSearching(true);
    const t = setTimeout(() => {
      searchQuran(term)
        .then(setHits)
        .catch(() => setHits([]))
        .finally(() => setSearching(false));
    }, 350);
    return () => clearTimeout(t);
  }, [term, isKeyword]);

  function jumpRef() {
    if (!ref) return;
    void navigate({ to: "/quran/$surah", params: { surah: String(ref.surah) } });
  }

  return (
    <>
      <PageHeader title="The Noble Quran" subtitle="Arabic · English · Audio · Tafsir" />
      <div className="px-5">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && jumpRef()}
            placeholder='Surah, "2:255", or keyword (e.g. "patience")…'
            className="w-full rounded-xl border border-input bg-card pl-10 pr-9 py-2.5 text-sm"
          />
          {searching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
          )}
        </div>
        {ref && (
          <button
            onClick={jumpRef}
            className="mt-2 w-full rounded-xl bg-primary text-primary-foreground py-2.5 text-sm font-semibold"
          >
            Go to {SURAHS.find((s) => s.number === ref.surah)?.englishName} {ref.surah}:{ref.ayah} →
          </button>
        )}

        {hits && (
          <div className="mt-3">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
              {hits.length} verse{hits.length === 1 ? "" : "s"} matching "{term}"
            </p>
            <ul className="space-y-2">
              {hits.map((h) => (
                <li key={`${h.surah}:${h.ayah}`}>
                  <Link
                    to="/quran/$surah"
                    params={{ surah: String(h.surah) }}
                    className="block rounded-xl border border-border bg-card p-3 active:bg-accent"
                  >
                    <p className="text-xs text-primary font-semibold">
                      {h.surahName} · {h.surah}:{h.ayah}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-3">{h.english}</p>
                  </Link>
                </li>
              ))}
              {hits.length === 0 && !searching && (
                <li className="text-sm text-muted-foreground text-center py-4">No matches found.</li>
              )}
            </ul>
          </div>
        )}

        {/* Quick rows */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {lastSurah && (
            <Link
              to="/quran/$surah"
              params={{ surah: String(lastSurah.surah) }}
              className="rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm"
            >
              <div className="flex items-center gap-1.5 text-xs uppercase text-primary tracking-wider">
                <BookOpen className="h-3.5 w-3.5" /> Continue
              </div>
              <p className="font-semibold mt-0.5 truncate">
                {SURAHS.find((s) => s.number === lastSurah.surah)?.englishName}
              </p>
              <p className="text-xs text-muted-foreground">Ayah {lastSurah.ayah}</p>
            </Link>
          )}
          <Link
            to="/bookmarks"
            className="rounded-xl border border-border bg-card p-3 text-sm"
          >
            <div className="flex items-center gap-1.5 text-xs uppercase text-muted-foreground tracking-wider">
              <Bookmark className="h-3.5 w-3.5" /> Bookmarks
            </div>
            <p className="font-semibold mt-0.5">{bookmarks.length} verse{bookmarks.length === 1 ? "" : "s"}</p>
            <p className="text-xs text-muted-foreground">Saved for later</p>
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-4 grid grid-cols-4 rounded-xl bg-muted p-1 text-sm">
          {(["surah", "juz", "hizb", "page"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-2 rounded-lg font-medium capitalize ${
                tab === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {tab === "surah" && <SurahList q={q} />}
          {tab === "juz" && <JuzGrid />}
          {tab === "hizb" && <HizbGrid />}
          {tab === "page" && <PageGrid />}
        </div>
      </div>
    </>
  );
}

function SurahList({ q }: { q: string }) {
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return SURAHS;
    return SURAHS.filter(
      (s) =>
        s.englishName.toLowerCase().includes(term) ||
        s.englishNameTranslation.toLowerCase().includes(term) ||
        s.name.includes(term) ||
        String(s.number) === term,
    );
  }, [q]);

  return (
    <ul className="divide-y divide-border rounded-2xl border border-border bg-card overflow-hidden">
      {filtered.map((s) => (
        <li key={s.number}>
          <Link
            to="/quran/$surah"
            params={{ surah: String(s.number) }}
            className="flex items-center gap-3 px-4 py-3 active:bg-accent"
          >
            <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center text-sm font-semibold">
              {s.number}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm">{s.englishName}</div>
              <div className="text-xs text-muted-foreground">
                {s.englishNameTranslation} · {s.numberOfAyahs} ayahs · {s.revelationType}
              </div>
            </div>
            <span className="arabic text-xl text-primary">{s.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function JuzGrid() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => (
        <Link
          key={j}
          to="/quran/juz/$juz"
          params={{ juz: String(j) }}
          className="rounded-xl border border-border bg-card p-3 text-center active:bg-accent"
        >
          <p className="text-xs uppercase text-muted-foreground tracking-wider">Juz</p>
          <p className="text-2xl font-bold text-primary">{j}</p>
        </Link>
      ))}
    </div>
  );
}

function HizbGrid() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {Array.from({ length: 60 }, (_, i) => i + 1).map((h) => (
        <Link
          key={h}
          to="/quran/hizb/$hizb"
          params={{ hizb: String(h) }}
          className="rounded-xl border border-border bg-card p-3 text-center active:bg-accent"
        >
          <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Hizb</p>
          <p className="text-xl font-bold text-primary">{h}</p>
        </Link>
      ))}
    </div>
  );
}

function PageGrid() {
  return (
    <div className="grid grid-cols-5 gap-2">
      {Array.from({ length: 604 }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          to="/quran/page/$page"
          params={{ page: String(p) }}
          className="rounded-lg border border-border bg-card py-2 text-center text-sm font-semibold active:bg-accent"
        >
          {p}
        </Link>
      ))}
    </div>
  );
}
