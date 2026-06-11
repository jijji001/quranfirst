import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { HADITHS } from "@/lib/islamic-content";

export const Route = createFileRoute("/hadith")({
  head: () => ({
    meta: [
      { title: "Hadith Library — Quran First" },
      { name: "description", content: "Read authentic hadith from major collections." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <PageHeader title="Hadith Library" subtitle={`${HADITHS.length} narrations · works offline`} back="/" />
        <div className="px-5 space-y-3 pb-6">
          {HADITHS.map((h) => (
            <article key={h.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground mb-2">
                <span className="text-primary font-semibold">{h.topic}</span>
                <span>
                  {h.collection} #{h.number}
                </span>
              </div>
              {h.narrator && (
                <p className="text-xs text-muted-foreground mb-2">Narrated by {h.narrator}</p>
              )}
              <p className="text-sm leading-relaxed">"{h.text}"</p>
            </article>
          ))}
        </div>
      </AppShell>
    </OnboardingGate>
  ),
});
