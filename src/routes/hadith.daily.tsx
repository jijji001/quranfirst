import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { fetchCollection, dailyHadithSeed } from "@/lib/hadith-data";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/hadith/daily")({
  head: () => ({
    meta: [
      { title: "Daily Hadith — Quran First" },
      { name: "description", content: "Today's hadith from Imam An-Nawawi's Forty." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <DailyPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function DailyPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["hadith-collection", "nawawi"],
    queryFn: () => fetchCollection("nawawi"),
    staleTime: Infinity,
  });
  const num = dailyHadithSeed();
  const hadith = data?.hadiths.find((h) => h.number === num);
  return (
    <>
      <PageHeader title="Today's Hadith" subtitle="From the Forty of Imam An-Nawawi" back="/hadith" />
      <div className="px-5 pb-8 space-y-4">
        {isLoading && <div className="h-48 rounded-2xl bg-muted animate-pulse" />}
        {hadith && (
          <article className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-3">
              Hadith {hadith.number} of 40
            </p>
            {hadith.arabic && (
              <p className="arabic text-xl leading-loose mb-4">{hadith.arabic}</p>
            )}
            <p className="text-sm leading-relaxed">"{hadith.english}"</p>
            {hadith.grades && (
              <p className="text-xs text-muted-foreground mt-3">{hadith.grades}</p>
            )}
            <Link
              to="/assistant"
              search={{
                q: `Explain this hadith and its lessons: "${hadith.english}" — Nawawi 40 #${hadith.number}.`,
                auto: 1,
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold"
            >
              <Sparkles className="h-4 w-4" /> Reflect with AI
            </Link>
          </article>
        )}
      </div>
    </>
  );
}
