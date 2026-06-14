import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useOnboarding, useStreak, useTheme, saveOnboarding } from "@/lib/storage";
import { Switch } from "@/components/ui/switch";
import { Library, Heart, ListOrdered, Sun, Clock, RefreshCw, User } from "lucide-react";

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — Quran First" },
      { name: "description", content: "Settings, library, adhkar, and more." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <More />
      </AppShell>
    </OnboardingGate>
  ),
});

function More() {
  const [onboarding] = useOnboarding();
  const [streak] = useStreak();
  const [theme, setTheme] = useTheme();

  return (
    <>
      <PageHeader title="More" />
      <div className="px-5 space-y-5 pb-6">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Your goal</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">
              {onboarding?.dailyGoalMinutes ?? 10} <span className="text-sm text-muted-foreground">min / day</span>
            </span>
            <div className="text-right text-xs text-muted-foreground">
              <div>🔥 {streak.current}d streak</div>
              <div>🏆 best {streak.longest}d</div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-1">Library</p>
          <ul className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden">
            <MoreItem to="/hadith" icon={Library} label="Hadith library" />
            <MoreItem to="/dua" icon={Heart} label="Duas" />
            <MoreItem to="/adhkar" icon={Sun} label="Morning & Evening adhkar" />
            <MoreItem to="/tasbih" icon={ListOrdered} label="Tasbih counter" />
            <MoreItem to="/prayer" icon={Clock} label="Prayer times & adhan" />
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-1">Settings</p>
          <ul className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden">
            <li className="flex items-center justify-between px-4 py-3 text-sm">
              <span>Dark mode</span>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(c) => setTheme(c ? "dark" : "light")}
              />
            </li>
            <li className="px-4 py-3 text-sm">
              <p className="font-medium mb-1">Daily goal</p>
              <div className="flex gap-2 mt-1">
                {[5, 10, 15, 30].map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      if (!onboarding) return;
                      saveOnboarding({ ...onboarding, dailyGoalMinutes: g as 5 | 10 | 15 | 30 });
                    }}
                    className={`flex-1 py-2 text-xs rounded-lg border ${
                      onboarding?.dailyGoalMinutes === g
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border"
                    }`}
                  >
                    {g}m
                  </button>
                ))}
              </div>
            </li>
            <MoreItem to="/about" icon={User} label="About the Developer" />
            <li
              className="flex items-center gap-3 px-4 py-3 text-sm text-destructive"
              onClick={() => {
                if (confirm("Reset all local data?")) {
                  localStorage.clear();
                  location.href = "/";
                }
              }}
            >
              <RefreshCw className="h-4 w-4" />
              Reset app
            </li>
          </ul>
        </div>

        <p className="text-center text-xs text-muted-foreground pt-4">
          Quran First · built with intention
        </p>
      </div>
    </>
  );
}

function MoreItem({
  to,
  icon: Icon,
  label,
}: {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-3 px-4 py-3 text-sm">
        <Icon className="h-4 w-4 text-primary" />
        <span className="flex-1">{label}</span>
        <span className="text-muted-foreground">→</span>
      </Link>
    </li>
  );
}
