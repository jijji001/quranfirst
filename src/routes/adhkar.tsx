import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { ADHKAR } from "@/lib/islamic-content";

export const Route = createFileRoute("/adhkar")({
  head: () => ({
    meta: [
      { title: "Morning & Evening Adhkar — Quran First" },
      { name: "description", content: "Daily adhkar to protect and remember Allah morning and evening." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Adhkar />
      </AppShell>
    </OnboardingGate>
  ),
});

function Adhkar() {
  const [tab, setTab] = useState<"morning" | "evening">(
    new Date().getHours() < 14 ? "morning" : "evening",
  );
  const items = ADHKAR.filter((a) => a.type === tab);
  return (
    <>
      <PageHeader title="Adhkar" subtitle="Remembrance morning & evening" back="/" />
      <div className="px-5 pb-6">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1 mb-4">
          {(["morning", "evening"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-2 text-sm font-semibold rounded-lg ${
                tab === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              {t === "morning" ? "☀️ Morning" : "🌙 Evening"}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {items.map((a) => (
            <article key={a.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">{a.title}</h3>
                <span className="text-xs rounded-full bg-primary/10 text-primary px-2 py-0.5">
                  ×{a.count}
                </span>
              </div>
              <p className="arabic text-2xl text-primary mt-2 leading-loose">{a.arabic}</p>
              <p className="text-sm mt-2 text-muted-foreground">{a.english}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2">{a.reference}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
