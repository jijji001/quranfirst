import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchHizb, type Ayah } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { AyahSheet } from "@/components/AyahSheet";

export const Route = createFileRoute("/quran/hizb/$hizb")({
  head: ({ params }) => ({
    meta: [
      { title: `Hizb ${params.hizb} — Quran First` },
      {
        name: "description",
        content: `Read Hizb ${params.hizb} of the Quran in Arabic with English translation.`,
      },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <HizbPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function HizbPage() {
  const { hizb } = Route.useParams();
  const num = Number(hizb);
  const { data, isLoading, error } = useQuery({
    queryKey: ["hizb", num],
    queryFn: () => fetchHizb(num),
    staleTime: Infinity,
  });
  const [active, setActive] = useState<Ayah | null>(null);

  return (
    <>
      <PageHeader title={`Hizb ${num}`} subtitle="1/60 of the Quran" back="/quran" />
      <div className="px-5 pb-8">
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
            ))}
          </div>
        )}
        {error && (
          <p className="text-sm rounded-2xl border border-destructive/30 bg-destructive/10 p-4">
            Couldn't load this hizb. Check your connection.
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
            <a
              href={`/quran/hizb/${num - 1}`}
              className="flex-1 rounded-xl border border-border bg-card py-3 text-center text-sm font-semibold"
            >
              ← Hizb {num - 1}
            </a>
          )}
          {num < 60 && (
            <a
              href={`/quran/hizb/${num + 1}`}
              className="flex-1 rounded-xl bg-primary text-primary-foreground py-3 text-center text-sm font-semibold"
            >
              Hizb {num + 1} →
            </a>
          )}
        </div>
      </div>
      <AyahSheet ayah={active} onClose={() => setActive(null)} onPlay={() => setActive(null)} />
    </>
  );
}
