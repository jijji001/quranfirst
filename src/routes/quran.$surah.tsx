import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { fetchSurah, SURAHS } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { recordReadingMinutes, setItem } from "@/lib/storage";

export const Route = createFileRoute("/quran/$surah")({
  head: ({ params }) => {
    const s = SURAHS.find((x) => x.number === Number(params.surah));
    return {
      meta: [
        { title: s ? `${s.englishName} — Quran First` : "Surah — Quran First" },
        {
          name: "description",
          content: s ? `Read Surah ${s.englishName} (${s.englishNameTranslation}) in Arabic and English.` : "Read the Quran",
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

  // Track reading time — 1 minute every 60s on this page
  useEffect(() => {
    const t = setInterval(() => recordReadingMinutes(1), 60_000);
    return () => clearInterval(t);
  }, []);

  // Save bookmark
  useEffect(() => {
    setItem("qf:last-surah", { surah: num, ayah: 1 });
  }, [num]);

  if (!meta) return <PageHeader title="Not found" back="/quran" />;

  return (
    <>
      <PageHeader
        title={meta.englishName}
        subtitle={`${meta.englishNameTranslation} · ${meta.numberOfAyahs} ayahs`}
        back="/quran"
      />
      <div className="px-5 pb-8">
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
            Couldn't load this surah. Check your connection — surahs you've opened before work offline.
          </div>
        )}
        {data && (
          <ol className="space-y-4">
            {data.map((a) => (
              <li key={a.numberInSurah} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="h-7 w-7 rounded-full bg-primary/10 text-primary grid place-items-center text-xs font-bold">
                    {a.numberInSurah}
                  </span>
                </div>
                <p className="arabic text-2xl text-foreground leading-loose">{a.arabic}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.english}</p>
              </li>
            ))}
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
    </>
  );
}

function SurahPageWrapper() {
  return <SurahPage />;
}
void SurahPageWrapper;
void useState;
