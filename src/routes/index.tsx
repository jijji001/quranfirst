import { createFileRoute, Link } from "@tanstack/react-router";
import { useOnboarding, useStreak, useMounted, getTodayMinutes, useLastSurah } from "@/lib/storage";
import { OnboardingGate } from "@/components/OnboardingGate";
import { AppShell } from "@/components/AppShell";
import { DailyMotivation } from "@/components/DailyMotivation";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen, Sparkles, Library, Heart, ListOrdered, Clock, Bell,
  Sun, Flame, Target, BarChart3, Compass, Calendar, Bookmark,
  LifeBuoy, CalendarDays, CheckSquare, Mail, Phone,
} from "lucide-react";
import type { ComponentType } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quran First — Daily Quran Habit" },
      { name: "description", content: "Build your daily Quran habit with reader, AI assistant, hadith, duas, prayer times, qibla, and streaks." },
      { name: "theme-color", content: "#0a3d2e" },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Dashboard />
      </AppShell>
    </OnboardingGate>
  ),
});

function Dashboard() {
  const mounted = useMounted();
  const [onboarding] = useOnboarding();
  const [streak] = useStreak();
  const [lastSurah] = useLastSurah();
  const goal = onboarding?.dailyGoalMinutes ?? 10;
  const today = mounted ? getTodayMinutes() : 0;
  const pct = Math.min(100, Math.round((today / goal) * 100));
  const today_friday = new Date().getDay() === 5;

  return (
    <div className="px-5 pt-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">As-salamu alaykum</p>
          <h1 className="text-2xl font-semibold mt-1">{greeting()}</h1>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1.5">
          <Flame className="h-4 w-4" />
          <span className="text-sm font-semibold">{streak.current}</span>
          <span className="text-xs">day{streak.current === 1 ? "" : "s"}</span>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-5 shadow-lg shadow-primary/20">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80">
          <Target className="h-3.5 w-3.5" />
          Today's goal
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl font-bold">{today}</span>
          <span className="opacity-80">/ {goal} min</span>
        </div>
        <Progress value={pct} className="mt-3 h-2 bg-primary-foreground/20" />
        {lastSurah ? (
          <Link
            to="/quran/$surah"
            params={{ surah: String(lastSurah.surah) }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground text-primary text-sm font-semibold px-4 py-2"
          >
            <BookOpen className="h-4 w-4" />
            Continue reading
          </Link>
        ) : (
          <Link
            to="/quran"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground text-primary text-sm font-semibold px-4 py-2"
          >
            <BookOpen className="h-4 w-4" />
            Start reading
          </Link>
        )}
      </div>

      {today_friday && (
        <Link to="/quran/$surah" params={{ surah: "18" }} className="mt-4 flex items-center gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-3.5">
          <Calendar className="h-5 w-5 text-gold-foreground" />
          <div className="flex-1">
            <p className="text-sm font-semibold">It's Friday — read Surah Al-Kahf</p>
            <p className="text-xs text-muted-foreground">A Sunnah of light between two Fridays.</p>
          </div>
        </Link>
      )}

      <Link
        to="/emergency"
        className="mt-4 flex items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-3.5 active:scale-[0.98] transition-transform"
      >
        <div className="h-10 w-10 rounded-xl bg-destructive/10 text-destructive grid place-items-center">
          <LifeBuoy className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Emergency Iman Mode</p>
          <p className="text-xs text-muted-foreground">Anxious, sad, or struggling? One tap for support.</p>
        </div>
      </Link>

      <div className="mt-4">
        <DailyMotivation />
      </div>

      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mt-7 mb-3">
        Quick start
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <Tile to="/quran" icon={BookOpen} label="Quran reader" />
        <Tile to="/assistant" icon={Sparkles} label="Islamic AI" />
        <Tile to="/hadith" icon={Library} label="Hadith" />
        <Tile to="/hadith/daily" icon={Calendar} label="Daily Hadith" />
        <Tile to="/dua" icon={Heart} label="Duas" />
        <Tile to="/tasbih" icon={ListOrdered} label="Tasbih" />
        <Tile to="/prayer" icon={Clock} label="Prayer times" />
        <Tile to="/adhkar" icon={Sun} label="Morning/Eve" />
        <Tile to="/qibla" icon={Compass} label="Qibla" />
        <Tile to="/bookmarks" icon={Bookmark} label="Bookmarks" />
        <Tile to="/calendar" icon={CalendarDays} label="Hijri Calendar" />
        <Tile to="/goals" icon={Target} label="Worship Goals" />
        <Tile to="/deeds" icon={CheckSquare} label="Good Deeds" />
      </div>

      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mt-7 mb-3">
        Your progress
      </h2>
      <div className="grid grid-cols-3 gap-3">
        <Stat icon={Flame} label="Streak" value={streak.current} suffix="d" />
        <Stat icon={BarChart3} label="Longest" value={streak.longest} suffix="d" />
        <Stat icon={Bell} label="Today" value={today} suffix="m" />
      </div>

      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mt-7 mb-3">
        Contact Developer
      </h2>
      <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
        <a href="mailto:abduljijji4@gmail.com" className="flex items-center gap-3 text-sm active:scale-[0.99] transition-transform">
          <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center shrink-0">
            <Mail className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
            <p className="font-medium truncate">abduljijji4@gmail.com</p>
          </div>
        </a>
        <a href="tel:08032500041" className="flex items-center gap-3 text-sm active:scale-[0.99] transition-transform">
          <div className="h-9 w-9 rounded-lg bg-gold/15 text-gold-foreground grid place-items-center shrink-0">
            <Phone className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
            <p className="font-medium truncate">08032500041</p>
          </div>
        </a>
        <Link
          to="/about"
          className="block text-center text-xs text-primary font-medium py-1"
        >
          View full developer profile →
        </Link>
      </div>

      <Link to="/more" className="block mt-6 text-center text-sm text-muted-foreground py-3">
        Settings, reminders, & more →
      </Link>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function Tile({
  to,
  icon: Icon,
  label,
}: {
  to: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-border bg-card p-4 flex flex-col gap-3 active:scale-[0.98] transition-transform"
    >
      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-sm font-semibold">{label}</span>
    </Link>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  suffix,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
  suffix: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 text-center">
      <Icon className="h-4 w-4 text-muted-foreground mx-auto" />
      <div className="mt-1.5 text-xl font-bold">
        {value}
        <span className="text-xs font-medium text-muted-foreground ml-0.5">{suffix}</span>
      </div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{label}</div>
    </div>
  );
}
