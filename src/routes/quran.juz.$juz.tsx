import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchJuz, type Ayah } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { AyahSheet } from "@/components/AyahSheet";

export const Route = createFileRoute("/quran/juz/$juz")({
  head: ({ params }) => ({
    meta: [
      { title: `Juz ${params.juz} — Quran First` },
      { name: "description", content: `Read Juz ${params.juz} of the Quran in Arabic with English translation.` },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <JuzPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function JuzPage() {
  const { juz } = Route.useParams();
  const num = Number(juz);
  const { data, isLoading, error } = useQuery({
    queryKey: ["juz", num],
    queryFn: () => fetchJuz(num),
    staleTime: Infinity,
  });
  const [active, setActive] = useState<Ayah | null>(null);

  return (
    <>
      <PageHeader title={`Juz ${num}`} subtitle="Para · 1/30 of the Quran" back="/quran" />
      <div className="px-5 pb-8">
        {isLoading && <div className="h-40 rounded-2xl bg-muted animate-pulse" />}
        {error && (
          <p className="text-sm rounded-2xl border border-destructive/30 bg-destructive/10 p-4">
            Couldn't load this juz.
          </p>
        )}
        {data && (
          <ol className="space-y-4">
            {data.map((a, idx) => {
              const showHeader = idx === 0 || data[idx - 1].surah !== a.surah;
              return (
                <li key={`${a.surah}:${a.numberInSurah}`}>
                  {showHeader && (
                    <p className="text-xs uppercase tracking-wider text-primary font-semibold mt-4 mb-2">
                      Surah {a.surah} · {a.surahName}
                    </p>
                  )}
                  <button
                    onClick={() => setActive(a)}
                    className="w-full text-left rounded-2xl border border-border bg-card p-4 active:bg-accent"
                  >
                    <div className="text-xs text-muted-foreground mb-2">
                      {a.surah}:{a.numberInSurah}
                    </div>
                    <p className="arabic text-xl leading-loose">{a.arabic}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{a.english}</p>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
        <div className="mt-6 flex gap-2">
          {num > 1 && (
            <a href={`/quran/juz/${num - 1}`} className="flex-1 rounded-xl border border-border bg-card py-3 text-center text-sm font-semibold">← Juz {num - 1}</a>
          )}
          {num < 30 && (
            <a href={`/quran/juz/${num + 1}`} className="flex-1 rounded-xl bg-primary text-primary-foreground py-3 text-center text-sm font-semibold">Juz {num + 1} →</a>
          )}
        </div>
      </div>
      <AyahSheet ayah={active} onClose={() => setActive(null)} onPlay={() => setActive(null)} />
    </>
  );
}
