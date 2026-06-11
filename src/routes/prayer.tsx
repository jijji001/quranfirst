import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal } from "@/lib/storage";
import { Bell, MapPin } from "lucide-react";

export const Route = createFileRoute("/prayer")({
  head: () => ({
    meta: [
      { title: "Prayer Times — Quran First" },
      { name: "description", content: "Daily prayer times with adhan reminders." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Prayer />
      </AppShell>
    </OnboardingGate>
  ),
});

type Coords = { lat: number; lon: number; city?: string };

function Prayer() {
  const [coords, setCoords] = useLocal<Coords | null>("qf:coords", null);
  const [reminders, setReminders] = useLocal<boolean>("qf:adhan", false);
  const [askingLoc, setAskingLoc] = useState(false);

  function getLocation() {
    setAskingLoc(true);
    if (!navigator.geolocation) {
      setAskingLoc(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setAskingLoc(false);
      },
      () => setAskingLoc(false),
      { timeout: 10000 },
    );
  }

  const date = new Date().toISOString().slice(0, 10);
  const { data, isLoading } = useQuery({
    queryKey: ["prayer", coords?.lat, coords?.lon, date],
    queryFn: async () => {
      if (!coords) return null;
      const res = await fetch(
        `https://api.aladhan.com/v1/timings/${date}?latitude=${coords.lat}&longitude=${coords.lon}&method=2`,
      );
      const json = (await res.json()) as { data: { timings: Record<string, string>; meta: { timezone: string } } };
      return json.data;
    },
    enabled: !!coords,
    staleTime: 60 * 60 * 1000,
  });

  async function enableReminders() {
    if (!("Notification" in window)) return;
    const p = await Notification.requestPermission();
    setReminders(p === "granted");
  }

  // Schedule next adhan notification (in-session only)
  useEffect(() => {
    if (!reminders || !data?.timings) return;
    const names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    const now = new Date();
    for (const n of names) {
      const t = data.timings[n];
      if (!t) continue;
      const [h, m] = t.split(":").map(Number);
      const when = new Date();
      when.setHours(h, m, 0, 0);
      if (when.getTime() > now.getTime()) {
        timers.push(
          setTimeout(() => {
            try {
              new Notification(`🕌 ${n} time`, { body: "It's time for prayer. Allahu Akbar." });
            } catch {
              /* ignore */
            }
          }, when.getTime() - now.getTime()),
        );
      }
    }
    return () => timers.forEach(clearTimeout);
  }, [reminders, data]);

  const prayers = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];

  return (
    <>
      <PageHeader title="Prayer Times" subtitle={new Date().toDateString()} back="/" />
      <div className="px-5 space-y-4 pb-6">
        {!coords && (
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <MapPin className="h-8 w-8 mx-auto text-primary" />
            <p className="text-sm mt-2">Allow location to see your prayer times.</p>
            <button
              onClick={getLocation}
              disabled={askingLoc}
              className="mt-3 rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-semibold disabled:opacity-50"
            >
              {askingLoc ? "Finding…" : "Use my location"}
            </button>
          </div>
        )}
        {coords && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {coords.lat.toFixed(2)}°, {coords.lon.toFixed(2)}°
            <button onClick={getLocation} className="ml-auto underline">
              Update
            </button>
          </div>
        )}

        {isLoading && <div className="h-72 rounded-2xl bg-muted animate-pulse" />}
        {data && (
          <ul className="rounded-2xl border border-border bg-card divide-y divide-border overflow-hidden">
            {prayers.map((p) => (
              <li key={p} className="flex items-center justify-between px-4 py-3">
                <span className="font-semibold text-sm">{p}</span>
                <span className="text-sm tabular-nums text-primary font-mono">{data.timings[p]}</span>
              </li>
            ))}
          </ul>
        )}

        {coords && (
          <button
            onClick={enableReminders}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-sm font-semibold"
          >
            <Bell className="h-4 w-4" />
            {reminders ? "Adhan reminders on" : "Enable adhan reminders"}
          </button>
        )}
      </div>
    </>
  );
}
