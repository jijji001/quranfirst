import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { DUAS } from "@/lib/islamic-content";

export const Route = createFileRoute("/dua")({
  head: () => ({
    meta: [
      { title: "Dua Library — Quran First" },
      { name: "description", content: "Authentic supplications for daily life — Arabic, transliteration, English." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <PageHeader title="Duas" subtitle={`${DUAS.length} authentic supplications · works offline`} back="/" />
        <div className="px-5 space-y-3 pb-6">
          {DUAS.map((d) => (
            <article key={d.id} className="rounded-2xl border border-border bg-card p-4">
              <h3 className="font-semibold text-sm">{d.title}</h3>
              <p className="arabic text-2xl text-primary mt-2 leading-loose">{d.arabic}</p>
              <p className="text-xs italic text-muted-foreground mt-2">{d.transliteration}</p>
              <p className="text-sm mt-2 leading-relaxed">{d.english}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-3">{d.reference}</p>
            </article>
          ))}
        </div>
      </AppShell>
    </OnboardingGate>
  ),
});
