import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { SURAHS } from "@/lib/quran-data";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { Search } from "lucide-react";

export const Route = createFileRoute("/quran")({
  head: () => ({
    meta: [
      { title: "Quran Reader — Quran First" },
      { name: "description", content: "Read all 114 surahs of the Quran in Arabic with English translation." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <SurahList />
      </AppShell>
    </OnboardingGate>
  ),
});

function SurahList() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return SURAHS;
    return SURAHS.filter(
      (s) =>
        s.englishName.toLowerCase().includes(term) ||
        s.englishNameTranslation.toLowerCase().includes(term) ||
        String(s.number) === term,
    );
  }, [q]);

  return (
    <>
      <PageHeader title="The Noble Quran" subtitle="114 surahs · Arabic + English" />
      <div className="px-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search surah…"
            className="w-full rounded-xl border border-input bg-card pl-10 pr-3 py-2.5 text-sm"
          />
        </div>
        <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card overflow-hidden">
          {filtered.map((s) => (
            <li key={s.number}>
              <Link
                to="/quran/$surah"
                params={{ surah: String(s.number) }}
                className="flex items-center gap-3 px-4 py-3 active:bg-accent"
              >
                <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary grid place-items-center text-sm font-semibold">
                  {s.number}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{s.englishName}</div>
                  <div className="text-xs text-muted-foreground">
                    {s.englishNameTranslation} · {s.numberOfAyahs} ayahs · {s.revelationType}
                  </div>
                </div>
                <span className="arabic text-xl text-primary">{s.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
