import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import {
  useVerseBookmarks,
  useHadithBookmarks,
} from "@/lib/bookmarks";
import { SURAHS } from "@/lib/quran-data";
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/bookmarks")({
  head: () => ({
    meta: [
      { title: "Bookmarks — Quran First" },
      { name: "description", content: "Your saved verses and hadith." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <BookmarksPage />
      </AppShell>
    </OnboardingGate>
  ),
});

function BookmarksPage() {
  const [verses, setVerses] = useVerseBookmarks();
  const [hadiths, setHadiths] = useHadithBookmarks();
  return (
    <>
      <PageHeader title="Bookmarks" subtitle="Saved verses & hadith" back="/" />
      <div className="px-5 pb-8 space-y-6">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Verses ({verses.length})
          </h2>
          {verses.length === 0 ? (
            <p className="text-sm text-muted-foreground rounded-2xl border border-dashed border-border p-4">
              Tap any ayah in the Quran reader and press Save.
            </p>
          ) : (
            <ul className="space-y-2">
              {verses.map((b) => {
                const meta = SURAHS.find((s) => s.number === b.surah);
                return (
                  <li
                    key={`${b.surah}:${b.ayah}`}
                    className="rounded-2xl border border-border bg-card p-4"
                  >
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <Link
                        to="/quran/$surah"
                        params={{ surah: String(b.surah) }}
                        className="text-primary font-semibold"
                      >
                        {meta?.englishName} · {b.surah}:{b.ayah}
                      </Link>
                      <button
                        onClick={() =>
                          setVerses((v) =>
                            v.filter((x) => !(x.surah === b.surah && x.ayah === b.ayah)),
                          )
                        }
                        aria-label="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {b.arabic && (
                      <p className="arabic text-lg leading-loose">{b.arabic}</p>
                    )}
                    {b.english && (
                      <p className="text-sm text-muted-foreground mt-1">"{b.english}"</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Hadith ({hadiths.length})
          </h2>
          {hadiths.length === 0 ? (
            <p className="text-sm text-muted-foreground rounded-2xl border border-dashed border-border p-4">
              Open any hadith and tap the bookmark icon to save it here.
            </p>
          ) : (
            <ul className="space-y-2">
              {hadiths.map((b) => (
                <li
                  key={`${b.collectionSlug}:${b.number}`}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <Link
                      to="/hadith/$collection"
                      params={{ collection: b.collectionSlug }}
                      className="text-primary font-semibold"
                    >
                      {b.collectionName} · #{b.number}
                    </Link>
                    <button
                      onClick={() =>
                        setHadiths((h) =>
                          h.filter(
                            (x) =>
                              !(x.collectionSlug === b.collectionSlug && x.number === b.number),
                          ),
                        )
                      }
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm">"{b.text}"</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
