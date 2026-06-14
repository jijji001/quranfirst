import { Link } from "@tanstack/react-router";
import { HADITHS } from "@/lib/islamic-content";
import { Sparkles } from "lucide-react";

const VERSES = [
  { ref: "Quran 65:3", text: "Whoever relies upon Allah — He is sufficient for him." },
  { ref: "Quran 94:5-6", text: "With hardship comes ease. With hardship comes ease." },
  { ref: "Quran 2:152", text: "Remember Me — I will remember you." },
  { ref: "Quran 39:53", text: "Do not despair of the mercy of Allah." },
  { ref: "Quran 13:28", text: "In the remembrance of Allah do hearts find rest." },
  { ref: "Quran 2:186", text: "When My servants ask about Me — I am near." },
  { ref: "Quran 3:159", text: "Allah loves those who put their trust in Him." },
];

const SUNNAHS = [
  "Begin every action with Bismillah.",
  "Smile — it is a charity (Tirmidhi).",
  "Drink water in three sips, sitting down.",
  "Sleep on your right side after wudu.",
  "Use the miswak / brush your teeth before prayer.",
  "Say salam first when you meet someone.",
  "Eat with your right hand from what is in front of you.",
];

const REMINDERS = [
  "One ayah today is better than a flood tomorrow.",
  "Small consistent deeds outweigh grand inconsistent ones.",
  "Your tears in sujood are seen before they fall.",
  "Allah's mercy outpaces His anger.",
  "Today is a page in your record — write something beautiful.",
];

function pickByDay<T>(arr: T[]): T {
  const start = new Date(new Date().getFullYear(), 0, 0).getTime();
  const day = Math.floor((Date.now() - start) / 86400000);
  return arr[day % arr.length];
}

export function DailyMotivation() {
  const verse = pickByDay(VERSES);
  const hadith = pickByDay(HADITHS);
  const sunnah = pickByDay(SUNNAHS);
  const reminder = pickByDay(REMINDERS);

  return (
    <div className="rounded-3xl border border-border bg-card overflow-hidden">
      <div className="px-4 py-3 bg-primary/5 flex items-center gap-2 border-b border-border">
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">Daily inspiration</span>
      </div>
      <div className="divide-y divide-border">
        <Item label="Verse" body={verse.text} ref={verse.ref} link={{ to: "/quran" }} />
        <Item
          label="Hadith"
          body={`"${hadith.text}"`}
          ref={`${hadith.collection} ${hadith.number}`}
          link={{ to: "/hadith/daily" }}
        />
        <Item label="Sunnah today" body={sunnah} />
        <Item label="Reminder" body={reminder} italic />
      </div>
    </div>
  );
}

function Item({
  label, body, ref, link, italic,
}: {
  label: string; body: string; ref?: string; link?: { to: string }; italic?: boolean;
}) {
  const content = (
    <div className="px-4 py-3">
      <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</div>
      <p className={`text-sm mt-1 leading-relaxed ${italic ? "italic text-muted-foreground" : ""}`}>{body}</p>
      {ref && <p className="text-xs text-primary font-semibold mt-1">{ref}</p>}
    </div>
  );
  // @ts-expect-error link generic
  return link ? <Link to={link.to} className="block active:bg-accent">{content}</Link> : content;
}
