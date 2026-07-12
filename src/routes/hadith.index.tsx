import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { COLLECTIONS, UPCOMING_COLLECTIONS } from "@/lib/hadith-data";
import { useHadithBookmarks } from "@/lib/bookmarks";
import { Bookmark, Calendar, Library } from "lucide-react";

export const Route = createFileRoute("/hadith/")({
  head: () => ({
    meta: [
      { title: "Hadith Library — Quran First" },
      {
        name: "description",
        content:
          "Read complete hadith collections — Nawawi 40, Sahih al-Bukhari, Muslim, Sunan collections, with Arabic and English.",
      },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <HadithHome />
      </AppShell>
    </OnboardingGate>
  ),
});

function HadithHome() {
  const [bookmarks] = useHadithBookmarks();
  return (
    <>
      <PageHeader title="Hadith Library" subtitle="Authenticated collections · Arabic + English" />
      <div className="px-5 pb-8 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/hadith/daily"
            className="rounded-2xl border border-gold/40 bg-gold/10 p-3"
          >
            <div className="flex items-center gap-1.5 text-xs uppercase text-gold-foreground tracking-wider">
              <Calendar className="h-3.5 w-3.5" /> Daily Hadith
            </div>
            <p className="font-semibold mt-0.5 text-sm">From Imam An-Nawawi</p>
            <p className="text-xs text-muted-foreground">New hadith every day</p>
          </Link>
          <Link
            to="/bookmarks"
            className="rounded-2xl border border-border bg-card p-3"
          >
            <div className="flex items-center gap-1.5 text-xs uppercase text-muted-foreground tracking-wider">
              <Bookmark className="h-3.5 w-3.5" /> Saved
            </div>
            <p className="font-semibold mt-0.5 text-sm">
              {bookmarks.length} hadith{bookmarks.length === 1 ? "" : "s"}
            </p>
            <p className="text-xs text-muted-foreground">Your bookmarks</p>
          </Link>
        </div>

        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-4 mb-1 px-1">
          Collections
        </h2>
        <ul className="space-y-2">
          {COLLECTIONS.map((c) => (
            <li key={c.slug}>
              <Link
                to="/hadith/$collection"
                params={{ collection: c.slug }}
                className="block rounded-2xl border border-border bg-card p-4 active:bg-accent"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm">{c.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{c.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <Library className="inline h-3 w-3 mr-1" />
                      {c.estimatedCount.toLocaleString()} hadith
                    </p>
                  </div>
                  <span className="arabic text-lg text-primary shrink-0">{c.arabicName}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl border border-dashed border-border p-4 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground mb-1">Coming soon</p>
          <p>
            We're working to add openly licensed editions of{" "}
            {UPCOMING_COLLECTIONS.join(", ")}. If you know a public-domain source, let us know
            via Settings.
          </p>
        </div>
      </div>
    </>
  );
}
