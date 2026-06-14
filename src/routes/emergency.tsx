import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { SITUATIONS, type Situation } from "@/lib/emergency-content";
import { toggleVerseBookmark, useVerseBookmarks } from "@/lib/bookmarks";
import { toast } from "sonner";
import {
  Heart, ListOrdered, Library, Sparkles, Share2,
  ArrowLeft, Bookmark, Play,
} from "lucide-react";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency Iman Mode — Quran First" },
      { name: "description", content: "Immediate Islamic spiritual support in moments of difficulty." },
    ],
  }),
  component: () => (
    <AppShell hideNav>
      <EmergencyMode />
    </AppShell>
  ),
});

function EmergencyMode() {
  const [active, setActive] = useState<Situation | null>(null);

  if (!active) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/15 via-background to-background">
        <div className="px-5 pt-8 pb-6 flex items-center gap-3">
          <Link to="/" className="h-9 w-9 grid place-items-center rounded-full bg-card border border-border">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">Emergency Iman</p>
            <h1 className="text-2xl font-semibold">How are you feeling?</h1>
          </div>
        </div>
        <p className="px-5 text-sm text-muted-foreground mb-6">
          Choose what's on your heart. Allah is closer to you than your jugular vein.
        </p>
        <div className="px-5 grid gap-2.5 pb-10">
          {SITUATIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s)}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left active:scale-[0.98] transition-transform"
            >
              <span className="text-2xl">{s.emoji}</span>
              <span className="font-semibold">{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return <SituationView s={active} onBack={() => setActive(null)} />;
}

function SituationView({ s, onBack }: { s: Situation; onBack: () => void }) {
  const [verseBms, setVerseBms] = useVerseBookmarks();

  function share() {
    const v = s.verses[0];
    const text = `${v.english}\n— ${v.ref}\n\n${s.reminder}`;
    if (navigator.share) {
      void navigator.share({ text, title: "A reminder" });
    } else {
      void navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    }
  }

  function saveVerse(ref: string, english: string) {
    const m = ref.match(/(\d+):(\d+)/);
    if (m) {
      setVerseBms(toggleVerseBookmark(verseBms, { surah: Number(m[1]), ayah: Number(m[2]), english }));
      toast.success("Saved to bookmarks");
    } else {
      toast.success("Saved");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/20 via-background to-background">
      <div className="px-5 pt-8 pb-4 flex items-center justify-between">
        <button onClick={onBack} className="h-9 w-9 grid place-items-center rounded-full bg-card border border-border">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span className="text-3xl">{s.emoji}</span>
      </div>

      <div className="px-5">
        <h1 className="text-2xl font-semibold leading-tight">{s.label}</h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground italic">{s.reminder}</p>
      </div>

      <Section title="Quran">
        {s.verses.map((v, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-base leading-relaxed">{v.english}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-primary font-semibold">{v.ref}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => saveVerse(v.ref, v.english)}
                  className="text-xs flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary"
                >
                  <Bookmark className="h-3 w-3" /> Save
                </button>
                <Link
                  to="/assistant"
                  search={{ q: `Explain ${v.ref}: ${v.english}`, auto: 1 }}
                  className="text-xs flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary text-primary-foreground"
                >
                  <Sparkles className="h-3 w-3" /> Explain
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Section>

      <Section title="Dua">
        {s.duas.map((d, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-right text-xl leading-loose" lang="ar" dir="rtl">{d.arabic}</p>
            <p className="mt-2 text-sm italic text-muted-foreground">{d.transliteration}</p>
            <p className="mt-1 text-sm">{d.english}</p>
            <p className="mt-2 text-xs text-primary font-semibold">{d.reference}</p>
          </div>
        ))}
      </Section>

      <Section title="Hadith">
        {s.hadith.map((h, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-sm leading-relaxed">"{h.text}"</p>
            <p className="mt-2 text-xs text-primary font-semibold">{h.reference}</p>
          </div>
        ))}
      </Section>

      <Section title="Dhikr">
        {s.dhikr.map((d, i) => (
          <div key={i} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-right text-lg" lang="ar" dir="rtl">{d.arabic}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d.english}</p>
            {d.count && (
              <Link
                to="/tasbih"
                className="mt-2 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary"
              >
                <ListOrdered className="h-3 w-3" /> Count {d.count}×
              </Link>
            )}
          </div>
        ))}
      </Section>

      <div className="px-5 mt-6 mb-10 grid grid-cols-2 gap-2.5">
        <Link to="/quran/$surah" params={{ surah: "36" }} className="rounded-2xl border border-border bg-card p-3.5 flex items-center gap-2 text-sm font-semibold active:scale-[0.98]">
          <Play className="h-4 w-4 text-primary" /> Listen Quran
        </Link>
        <Link to="/dua" className="rounded-2xl border border-border bg-card p-3.5 flex items-center gap-2 text-sm font-semibold active:scale-[0.98]">
          <Heart className="h-4 w-4 text-primary" /> Open Duas
        </Link>
        <Link to="/tasbih" className="rounded-2xl border border-border bg-card p-3.5 flex items-center gap-2 text-sm font-semibold active:scale-[0.98]">
          <ListOrdered className="h-4 w-4 text-primary" /> Dhikr Counter
        </Link>
        <Link to="/hadith" className="rounded-2xl border border-border bg-card p-3.5 flex items-center gap-2 text-sm font-semibold active:scale-[0.98]">
          <Library className="h-4 w-4 text-primary" /> Hadith
        </Link>
        <button
          onClick={share}
          className="col-span-2 rounded-2xl border border-border bg-card p-3.5 flex items-center justify-center gap-2 text-sm font-semibold active:scale-[0.98]"
        >
          <Share2 className="h-4 w-4 text-primary" /> Share this reminder
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-5 mt-6">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">{title}</h2>
      <div className="grid gap-2.5">{children}</div>
    </div>
  );
}
