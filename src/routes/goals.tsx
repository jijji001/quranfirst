import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal, useMounted } from "@/lib/storage";
import { Check, Plus, Target, Trash2, Trophy } from "lucide-react";
import { toast } from "sonner";

type Goal = {
  id: string;
  title: string;
  target: number; // count to hit
  unit: string;
  progress: number;
  streak: number;
  lastDate: string | null;
  createdAt: number;
};

const TEMPLATES: Omit<Goal, "id" | "progress" | "streak" | "lastDate" | "createdAt">[] = [
  { title: "Finish one Juz", target: 30, unit: "days" },
  { title: "Read one page daily", target: 30, unit: "days" },
  { title: "Pray all 5 prayers on time", target: 30, unit: "days" },
  { title: "Read one Hadith daily", target: 30, unit: "days" },
  { title: "Complete morning adhkar", target: 30, unit: "days" },
  { title: "Complete evening adhkar", target: 30, unit: "days" },
  { title: "Memorize a new Surah", target: 1, unit: "surah" },
  { title: "Memorize a new dua", target: 1, unit: "dua" },
];

export const Route = createFileRoute("/goals")({
  head: () => ({
    meta: [
      { title: "Worship Planner — Quran First" },
      { name: "description", content: "Set spiritual goals and track your progress." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <GoalsPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function todayStr() { return new Date().toISOString().slice(0, 10); }

function GoalsPage() {
  const mounted = useMounted();
  const [goals, setGoals] = useLocal<Goal[]>("qf:goals", []);

  function addTemplate(t: typeof TEMPLATES[number]) {
    const g: Goal = { ...t, id: crypto.randomUUID(), progress: 0, streak: 0, lastDate: null, createdAt: Date.now() };
    setGoals([...goals, g]);
  }

  function tick(id: string) {
    const today = todayStr();
    setGoals(goals.map((g) => {
      if (g.id !== id) return g;
      if (g.lastDate === today) return g;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const streak = g.lastDate === yesterday ? g.streak + 1 : 1;
      const progress = Math.min(g.target, g.progress + 1);
      if (progress >= g.target) toast.success(`🎉 ${g.title} — milestone reached!`);
      return { ...g, progress, streak, lastDate: today };
    }));
  }

  function remove(id: string) {
    setGoals(goals.filter((g) => g.id !== id));
  }

  return (
    <div>
      <PageHeader title="Worship Planner" subtitle="Small steady deeds, beloved to Allah" />

      <div className="px-5">
        {mounted && goals.length > 0 && (
          <>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Your goals
            </h2>
            <div className="grid gap-3 mb-7">
              {goals.map((g) => {
                const pct = Math.round((g.progress / g.target) * 100);
                const done = g.lastDate === todayStr();
                const complete = g.progress >= g.target;
                return (
                  <div key={g.id} className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-semibold text-sm flex items-center gap-1.5">
                          {complete && <Trophy className="h-4 w-4 text-gold-foreground" />}
                          {g.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {g.progress} / {g.target} {g.unit} · streak {g.streak}d
                        </p>
                      </div>
                      <button onClick={() => remove(g.id)} className="text-muted-foreground p-1">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-primary/10 overflow-hidden">
                      <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <button
                      onClick={() => tick(g.id)}
                      disabled={done || complete}
                      className="mt-3 w-full rounded-xl bg-primary text-primary-foreground py-2 text-sm font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40"
                    >
                      <Check className="h-4 w-4" />
                      {complete ? "Completed" : done ? "Done today" : "Mark today"}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          Add a goal
        </h2>
        <div className="grid gap-2 pb-8">
          {TEMPLATES.map((t) => (
            <button
              key={t.title}
              onClick={() => addTemplate(t)}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-left active:bg-accent"
            >
              <Target className="h-4 w-4 text-primary" />
              <span className="flex-1 text-sm">{t.title}</span>
              <Plus className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
