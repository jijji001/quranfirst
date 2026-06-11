import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal } from "@/lib/storage";
import { RotateCcw } from "lucide-react";

export const Route = createFileRoute("/tasbih")({
  head: () => ({
    meta: [
      { title: "Tasbih Counter — Quran First" },
      { name: "description", content: "A digital tasbih to track your dhikr." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Tasbih />
      </AppShell>
    </OnboardingGate>
  ),
});

const PHRASES = [
  { ar: "سُبْحَانَ اللَّهِ", en: "SubhanAllah", target: 33 },
  { ar: "الْحَمْدُ لِلَّهِ", en: "Alhamdulillah", target: 33 },
  { ar: "اللَّهُ أَكْبَرُ", en: "Allahu Akbar", target: 34 },
  { ar: "لَا إِلَهَ إِلَّا اللَّهُ", en: "La ilaha illa Allah", target: 100 },
];

function Tasbih() {
  const [count, setCount] = useLocal<number>("qf:tasbih:count", 0);
  const [idx, setIdx] = useLocal<number>("qf:tasbih:idx", 0);
  const phrase = PHRASES[idx];

  function tick() {
    setCount((c) => c + 1);
    if (navigator.vibrate) navigator.vibrate(10);
  }

  return (
    <>
      <PageHeader title="Tasbih" back="/" />
      <div className="px-5 flex flex-col items-center pb-6">
        <div className="flex gap-1.5 mb-6">
          {PHRASES.map((p, i) => (
            <button
              key={p.en}
              onClick={() => {
                setIdx(i);
                setCount(0);
              }}
              className={`text-xs px-3 py-1.5 rounded-full ${
                i === idx ? "bg-primary text-primary-foreground" : "bg-card border border-border"
              }`}
            >
              {p.en}
            </button>
          ))}
        </div>

        <p className="arabic text-4xl text-primary mb-2">{phrase.ar}</p>
        <p className="text-sm text-muted-foreground mb-6">
          {phrase.en} · target {phrase.target}
        </p>

        <button
          onClick={tick}
          className="h-64 w-64 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground grid place-items-center shadow-2xl shadow-primary/30 active:scale-95 transition-transform"
        >
          <div className="text-center">
            <div className="text-6xl font-bold">{count}</div>
            <div className="text-xs uppercase tracking-widest opacity-80 mt-1">Tap</div>
          </div>
        </button>

        <button
          onClick={() => setCount(0)}
          className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>
    </>
  );
}
