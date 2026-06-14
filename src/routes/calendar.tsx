import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import {
  toHijri, HIJRI_MONTHS, ISLAMIC_EVENTS, nextHijri, daysUntil,
  isWhiteDay, isMondayOrThursday,
} from "@/lib/hijri";
import { useMounted } from "@/lib/storage";
import { Calendar, Moon, Sparkles } from "lucide-react";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Islamic Calendar — Quran First" },
      { name: "description", content: "Hijri date, Islamic events, Ramadan and Eid countdowns." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <CalendarPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function CalendarPage() {
  const mounted = useMounted();
  if (!mounted) return <div className="px-5 pt-8">Loading…</div>;

  const today = new Date();
  const h = toHijri(today);
  const upcoming = ISLAMIC_EVENTS
    .map((e) => ({ ...e, date: nextHijri(e.month, e.day) }))
    .map((e) => ({ ...e, days: daysUntil(e.date) }))
    .sort((a, b) => a.days - b.days);

  return (
    <div>
      <PageHeader title="Islamic Calendar" subtitle="Hijri dates & key reminders" />

      <div className="px-5">
        <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/85 text-primary-foreground p-6 shadow-lg shadow-primary/20">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80">
            <Moon className="h-3.5 w-3.5" /> Today
          </div>
          <div className="mt-2 text-4xl font-bold">{h.day} {h.monthName}</div>
          <div className="text-sm opacity-80 mt-1">{h.year} AH</div>
          <div className="text-xs opacity-70 mt-3">
            {today.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>

        {(isWhiteDay(h) || isMondayOrThursday(today)) && (
          <div className="mt-4 rounded-2xl border border-gold/40 bg-gold/10 p-4 flex gap-3">
            <Sparkles className="h-5 w-5 text-gold-foreground shrink-0 mt-0.5" />
            <div className="text-sm">
              {isWhiteDay(h) && <p className="font-semibold">Today is a White Day — fasting is Sunnah.</p>}
              {isMondayOrThursday(today) && <p className="font-semibold">Today is {today.toLocaleDateString(undefined,{weekday:"long"})} — the Prophet ﷺ fasted on this day.</p>}
            </div>
          </div>
        )}

        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-7 mb-3">
          Upcoming
        </h2>
        <div className="grid gap-2.5">
          {upcoming.map((e) => (
            <div key={e.name} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary grid place-items-center text-lg font-bold">
                {e.days}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{e.name}</p>
                <p className="text-xs text-muted-foreground">
                  {e.day} {HIJRI_MONTHS[e.month - 1]} · in {e.days} day{e.days === 1 ? "" : "s"}
                </p>
                {e.note && <p className="text-xs text-primary mt-0.5">{e.note}</p>}
              </div>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>

        <div className="h-8" />
      </div>
    </div>
  );
}
