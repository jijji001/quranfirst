import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal, useMounted } from "@/lib/storage";
import { Plus, Minus } from "lucide-react";

type DeedLog = Record<string, Record<string, number>>; // { date: { deedId: count } }

const DEEDS = [
  { id: "charity", label: "Charity (Sadaqah)", emoji: "💝" },
  { id: "parents", label: "Helped parents", emoji: "👵" },
  { id: "relatives", label: "Visited relatives", emoji: "🤝" },
  { id: "voluntary", label: "Voluntary prayers", emoji: "🕌" },
  { id: "quran", label: "Read Quran", emoji: "📖" },
  { id: "dhikr", label: "Dhikr", emoji: "📿" },
  { id: "fast", label: "Fasting", emoji: "🌙" },
  { id: "smile", label: "Smiled at others", emoji: "🙂" },
  { id: "help", label: "Helped someone", emoji: "🫶" },
];

function todayStr() { return new Date().toISOString().slice(0, 10); }
function pastDays(n: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    out.push(new Date(Date.now() - i * 86400000).toISOString().slice(0, 10));
  }
  return out;
}

export const Route = createFileRoute("/deeds")({
  head: () => ({
    meta: [
      { title: "Good Deeds — Quran First" },
      { name: "description", content: "Track your daily good deeds for personal motivation." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <DeedsPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function DeedsPage() {
  const mounted = useMounted();
  const [log, setLog] = useLocal<DeedLog>("qf:deeds", {});
  const today = todayStr();
  const todayLog = log[today] ?? {};

  function bump(id: string, delta: number) {
    const cur = (log[today]?.[id] ?? 0) + delta;
    if (cur < 0) return;
    setLog({ ...log, [today]: { ...(log[today] ?? {}), [id]: cur } });
  }

  // weekly + monthly totals
  const week = pastDays(7);
  const month = pastDays(30);
  const sumOver = (days: string[]) =>
    days.reduce((acc, d) => acc + Object.values(log[d] ?? {}).reduce((s, n) => s + n, 0), 0);

  return (
    <div>
      <PageHeader title="Good Deeds" subtitle="Only Allah knows and rewards. This is for you." />

      {mounted && (
        <div className="px-5">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="This week" value={sumOver(week)} />
            <Stat label="This month" value={sumOver(month)} />
          </div>

          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-7 mb-3">
            Today
          </h2>
          <div className="grid gap-2 pb-8">
            {DEEDS.map((d) => {
              const count = todayLog[d.id] ?? 0;
              return (
                <div key={d.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                  <span className="text-xl">{d.emoji}</span>
                  <span className="flex-1 text-sm font-medium">{d.label}</span>
                  <button
                    onClick={() => bump(d.id, -1)}
                    disabled={count === 0}
                    className="h-8 w-8 rounded-full bg-muted grid place-items-center disabled:opacity-30"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{count}</span>
                  <button
                    onClick={() => bump(d.id, 1)}
                    className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5">{label}</div>
    </div>
  );
}
