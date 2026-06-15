import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { fetchSurah, SURAHS, ayahAudioUrl, type Ayah } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { recordReadingMinutes, setItem } from "@/lib/storage";
import {
  useVerseBookmarks,
  isVerseBookmarked,
} from "@/lib/bookmarks";
import { AyahSheet } from "@/components/AyahSheet";
import { Bookmark, BookmarkCheck, Pause, Play, Square, SkipBack, SkipForward, Gauge } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export const Route = createFileRoute("/quran/$surah")({
  head: ({ params }) => {
    const s = SURAHS.find((x) => x.number === Number(params.surah));
    return {
      meta: [
        { title: s ? `${s.englishName} — Quran First` : "Surah — Quran First" },
        {
          name: "description",
          content: s
            ? `Read Surah ${s.englishName} (${s.englishNameTranslation}) in Arabic with English translation, audio recitation, and tafsir.`
            : "Read the Quran",
        },
      ],
    };
  },
  component: () => (
    <OnboardingGate>
      <AppShell>
        <SurahPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function SurahPage() {
  const { surah } = Route.useParams();
  const num = Number(surah);
  const meta = SURAHS.find((s) => s.number === num);
  const { data, isLoading, error } = useQuery({
    queryKey: ["surah", num],
    queryFn: () => fetchSurah(num),
    staleTime: Infinity,
  });

  const [activeAyah, setActiveAyah] = useState<Ayah | null>(null);
  const [playing, setPlaying] = useState<number | null>(null); // numberInSurah
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0); // 0..1
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingIdxRef = useRef<number>(-1);
  const [bookmarks] = useVerseBookmarks();

  // Track reading time — 1 minute every 60s on this page
  useEffect(() => {
    const t = setInterval(() => recordReadingMinutes(1), 60_000);
    return () => clearInterval(t);
  }, []);

  // Save bookmark to last-read on mount + as user scrolls past ayahs
  useEffect(() => {
    setItem("qf:last-surah", { surah: num, ayah: 1 });
  }, [num]);

  useEffect(() => {
    if (!data) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const a = Number((e.target as HTMLElement).dataset.ayah);
            if (a) setItem("qf:last-surah", { surah: num, ayah: a });
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("[data-ayah]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [data, num]);

  function playAt(i: number) {
    if (!data) return;
    if (i < 0 || i >= data.length) {
      setPlaying(null);
      return;
    }
    const target = data[i];
    if (!target.number) {
      playAt(i + 1);
      return;
    }
    playingIdxRef.current = i;
    setPlaying(target.numberInSurah);
    setPaused(false);
    const el = audioRef.current!;
    el.src = ayahAudioUrl(target.number);
    el.playbackRate = speed;
    el.onended = () => playAt(i + 1);
    el.onerror = () => setPlaying(null);
    el.ontimeupdate = () => {
      setCurrentTime(el.currentTime);
      setDuration(el.duration || 0);
      setProgress(el.duration ? el.currentTime / el.duration : 0);
    };
    void el.play();
    const node = document.querySelector(`[data-ayah="${target.numberInSurah}"]`);
    node?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function playFrom(a: Ayah) {
    if (!data) return;
    const idx = data.findIndex((x) => x.numberInSurah === a.numberInSurah);
    if (idx >= 0) playAt(idx);
  }

  function togglePause() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  }

  function stopAudio() {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    el.removeAttribute("src");
    el.load();
    setPlaying(null);
    setPaused(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
  }

  function seek(p: number) {
    const el = audioRef.current;
    if (!el || !el.duration) return;
    el.currentTime = p * el.duration;
  }

  function changeSpeed() {
    const next = speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : speed === 1.5 ? 2 : speed === 2 ? 0.75 : 1;
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }

  function fmt(t: number) {
    if (!isFinite(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  if (!meta) return <PageHeader title="Not found" back="/quran" />;

  return (
    <>
      <PageHeader
        title={meta.englishName}
        subtitle={`${meta.englishNameTranslation} · ${meta.numberOfAyahs} ayahs · ${meta.revelationType}`}
        back="/quran"
      />
      <div className="px-5 pb-28">
        {num !== 9 && num !== 1 && (
          <p className="arabic text-2xl text-center text-primary py-4">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        )}
        {isLoading && (
          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
            Couldn't load this surah. Surahs you've opened before work offline.
          </div>
        )}
        {data && (
          <ol className="space-y-4">
            {data.map((a) => {
              const isPlaying = playing === a.numberInSurah;
              const bookmarked = isVerseBookmarked(bookmarks, num, a.numberInSurah);
              return (
                <li
                  key={a.numberInSurah}
                  data-ayah={a.numberInSurah}
                  className={`rounded-2xl border p-4 transition-colors cursor-pointer active:bg-accent ${
                    isPlaying
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card"
                  }`}
                  onClick={() => setActiveAyah({ ...a, surah: num })}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="h-7 w-7 rounded-full bg-primary/10 text-primary grid place-items-center text-xs font-bold">
                      {a.numberInSurah}
                    </span>
                    {bookmarked ? (
                      <BookmarkCheck className="h-4 w-4 text-primary" />
                    ) : (
                      <Bookmark className="h-4 w-4 text-muted-foreground/40" />
                    )}
                  </div>
                  <p className="arabic text-2xl text-foreground leading-loose">{a.arabic}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {a.english}
                  </p>
                </li>
              );
            })}
          </ol>
        )}

        <div className="mt-6 flex gap-2">
          {num > 1 && (
            <a
              href={`/quran/${num - 1}`}
              className="flex-1 rounded-xl border border-border bg-card py-3 text-center text-sm font-semibold"
            >
              ← Previous
            </a>
          )}
          {num < 114 && (
            <a
              href={`/quran/${num + 1}`}
              className="flex-1 rounded-xl bg-primary text-primary-foreground py-3 text-center text-sm font-semibold"
            >
              Next →
            </a>
          )}
        </div>
      </div>

      <audio ref={audioRef} preload="none" />

      {playing !== null && (
        <div className="fixed bottom-20 inset-x-0 z-30 max-w-md mx-auto px-3">
          <div className="rounded-2xl bg-primary text-primary-foreground shadow-lg px-4 py-3 space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-wider opacity-80">Mishary Alafasy</p>
                <p className="text-sm font-semibold truncate">
                  {meta.englishName} · Ayah {playing}
                </p>
              </div>
              <button
                onClick={changeSpeed}
                className="h-8 px-2 rounded-full bg-primary-foreground/15 text-xs font-semibold flex items-center gap-1"
                aria-label="Playback speed"
              >
                <Gauge className="h-3.5 w-3.5" />
                {speed}x
              </button>
            </div>
            <div className="flex items-center gap-2 text-[10px] opacity-90">
              <span className="tabular-nums w-8">{fmt(currentTime)}</span>
              <Slider
                value={[progress * 100]}
                max={100}
                step={0.5}
                onValueChange={(v) => seek((v[0] ?? 0) / 100)}
                className="flex-1"
              />
              <span className="tabular-nums w-8 text-right">{fmt(duration)}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => playAt(playingIdxRef.current - 1)}
                disabled={playingIdxRef.current <= 0}
                className="h-9 w-9 grid place-items-center rounded-full bg-primary-foreground/15 disabled:opacity-40"
                aria-label="Previous ayah"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                onClick={togglePause}
                className="h-10 w-10 grid place-items-center rounded-full bg-primary-foreground text-primary"
                aria-label={paused ? "Play" : "Pause"}
              >
                {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
              </button>
              <button
                onClick={() => playAt(playingIdxRef.current + 1)}
                disabled={!data || playingIdxRef.current >= (data.length - 1)}
                className="h-9 w-9 grid place-items-center rounded-full bg-primary-foreground/15 disabled:opacity-40"
                aria-label="Next ayah"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <button
                onClick={stopAudio}
                className="h-9 w-9 grid place-items-center rounded-full bg-primary-foreground/15 ml-2"
                aria-label="Stop"
              >
                <Square className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <AyahSheet
        ayah={activeAyah}
        onClose={() => setActiveAyah(null)}
        onPlay={(a) => {
          setActiveAyah(null);
          playFrom(a);
        }}
      />
    </>
  );
}
