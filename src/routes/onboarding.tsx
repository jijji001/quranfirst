import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { saveOnboarding } from "@/lib/storage";
import { DISTRACTING_APPS } from "@/lib/islamic-content";
import { Moon, Check } from "lucide-react";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Welcome — Quran First" },
      { name: "description", content: "Set your daily Quran goal and start your journey." },
    ],
  }),
  component: OnboardingPage,
});

type Step = "welcome" | "goal" | "reduce" | "done";
const GOALS: Array<5 | 10 | 15 | 30> = [5, 10, 15, 30];

function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("welcome");
  const [goal, setGoal] = useState<5 | 10 | 15 | 30>(10);
  const [reduce, setReduce] = useState<string[]>([]);
  const [custom, setCustom] = useState("");
  const [customApps, setCustomApps] = useState<string[]>([]);

  function toggle(id: string) {
    setReduce((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));
  }

  function finish() {
    saveOnboarding({
      dailyGoalMinutes: goal,
      reduceApps: reduce,
      customApps,
      completedAt: new Date().toISOString(),
    });
    navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col px-6 py-8">
      {step === "welcome" && (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <div className="h-24 w-24 rounded-3xl bg-primary text-primary-foreground grid place-items-center shadow-lg shadow-primary/20">
            <Moon className="h-12 w-12" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Quran First</h1>
            <p className="text-muted-foreground mt-2 leading-relaxed">
              Put the Book of Allah before the scroll. Build a daily habit, replace what distracts you.
            </p>
          </div>
          <p className="arabic text-2xl text-primary">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <Button size="lg" className="w-full" onClick={() => setStep("goal")}>
            Begin
          </Button>
        </div>
      )}

      {step === "goal" && (
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-semibold">Your daily Quran goal</h2>
            <p className="text-muted-foreground text-sm mt-1">A little every day beats a lot once.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {GOALS.map((g) => (
              <button
                key={g}
                onClick={() => setGoal(g)}
                className={`rounded-2xl border-2 p-6 text-center transition-all ${
                  goal === g
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="text-3xl font-bold">{g}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">min / day</div>
              </button>
            ))}
          </div>
          <div className="mt-auto flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setStep("welcome")}>
              Back
            </Button>
            <Button className="flex-1" onClick={() => setStep("reduce")}>
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === "reduce" && (
        <div className="flex-1 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-semibold">Apps to reduce</h2>
            <p className="text-muted-foreground text-sm mt-1">
              We'll remind you to open Quran First first.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {DISTRACTING_APPS.map((a) => {
              const on = reduce.includes(a.id);
              return (
                <button
                  key={a.id}
                  onClick={() => toggle(a.id)}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                    on ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <span className="text-2xl">{a.icon}</span>
                  <span className="text-sm font-medium flex-1">{a.label}</span>
                  {on && <Check className="h-4 w-4 text-primary" />}
                </button>
              );
            })}
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Custom apps</p>
            <div className="flex gap-2">
              <input
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="e.g. Discord"
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
              />
              <Button
                variant="outline"
                onClick={() => {
                  if (custom.trim()) {
                    setCustomApps((c) => [...c, custom.trim()]);
                    setCustom("");
                  }
                }}
              >
                Add
              </Button>
            </div>
            {customApps.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {customApps.map((c, i) => (
                  <span key={i} className="text-xs rounded-full bg-accent px-2.5 py-1">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-auto flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setStep("goal")}>
              Back
            </Button>
            <Button className="flex-1" onClick={finish}>
              Start my journey
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
