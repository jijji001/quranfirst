import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { z } from "zod";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { fetchCollection, COLLECTIONS } from "@/lib/hadith-data";
import {
  useHadithBookmarks,
  toggleHadithBookmark,
  isHadithBookmarked,
} from "@/lib/bookmarks";
import { Bookmark, BookmarkCheck, Search, Sparkles, ChevronDown } from "lucide-react";

const searchSchema = z.object({ book: z.string().optional(), q: z.string().optional() });

export const Route = createFileRoute("/hadith/$collection")({
  validateSearch: searchSchema,
  head: ({ params }) => {
    const c = COLLECTIONS.find((x) => x.slug === params.collection);
    return {
      meta: [
        { title: `${c?.name ?? "Hadith"} — Quran First` },
        { name: "description", content: c?.description ?? "Hadith collection" },
      ],
    };
  },
  component: () => (
    <OnboardingGate>
      <AppShell>
        <CollectionPage />
      </AppShell>
    </OnboardingGate>
  ),
});

const AI_ACTIONS = [
  {
    label: "Explain",
    build: (name: string, num: number, text: string) =>
      `Explain this hadith in plain language and its key meaning: "${text}" — ${name} ${num}. Reference classical commentary (e.g. Fath al-Bari, Sharh an-Nawawi) where relevant.`,
  },
  {
    label: "Translate",
    build: (name: string, num: number, text: string) =>
      `Provide a precise English translation of this hadith from ${name} ${num}, noting any nuances of the Arabic: "${text}".`,
  },
  {
    label: "Benefits",
    build: (name: string, num: number, text: string) =>
      `List 4-6 practical benefits and lessons (fawa'id) Muslims can apply today from this hadith — ${name} ${num}: "${text}". Ground each in classical scholarship.`,
  },
  {
    label: "Related Hadith",
    build: (name: string, num: number, text: string) =>
      `Cite 3-5 related hadith from the Six Books that complement: "${text}" (${name} ${num}). Provide collection + hadith number for each.`,
  },
  {
    label: "References",
    build: (name: string, num: number, text: string) =>
      `Provide the authentication status (Sahih/Hasan/Da'if), chain of narration overview, and any cross-references to other collections for: "${text}" — ${name} ${num}.`,
  },
];

function CollectionPage() {
  const { collection: slug } = Route.useParams();
  const { book: bookId, q } = Route.useSearch();
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  const [search, setSearch] = useState(q ?? "");
  const [openHadith, setOpenHadith] = useState<number | null>(null);
  const [bookmarks, setBookmarks] = useHadithBookmarks();

  const { data, isLoading, error } = useQuery({
    queryKey: ["hadith-collection", slug],
    queryFn: () => fetchCollection(slug),
    staleTime: Infinity,
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    let list = data.hadiths;
    if (bookId) {
      const sec = data.sections.find((s) => s.id === bookId);
      if (sec) list = list.filter((h) => h.number >= sec.first && h.number <= sec.last);
    }
    const term = search.trim().toLowerCase();
    if (term) {
      list = list.filter(
        (h) =>
          h.english.toLowerCase().includes(term) ||
          h.arabic.includes(term) ||
          String(h.number) === term,
      );
    }
    return list.slice(0, 200); // keep DOM reasonable
  }, [data, bookId, search]);

  if (!collection) return <PageHeader title="Not found" back="/hadith" />;

  return (
    <>
      <PageHeader title={collection.name} subtitle={collection.arabicName} back="/hadith" />
      <div className="px-5 pb-8 space-y-3">
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />
            ))}
            <p className="text-xs text-muted-foreground text-center">
              Loading collection… (large collections take a moment on first load)
            </p>
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
            Couldn't load this collection. Please check your connection.
          </div>
        )}

        {data && (
          <>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search within this collection…"
                className="w-full rounded-xl border border-input bg-card pl-10 pr-3 py-2.5 text-sm"
              />
            </div>

            {data.sections.length > 1 && (
              <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1">
                <Link
                  to="/hadith/$collection"
                  params={{ collection: slug }}
                  search={{}}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${!bookId ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground"}`}
                >
                  All ({data.hadiths.length})
                </Link>
                {data.sections.map((s) => (
                  <Link
                    key={s.id}
                    to="/hadith/$collection"
                    params={{ collection: slug }}
                    search={{ book: s.id }}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${bookId === s.id ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground"}`}
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            )}

            <p className="text-xs text-muted-foreground px-1">
              Showing {filtered.length} of {data.hadiths.length}
              {filtered.length === 200 ? " (refine search to narrow)" : ""}
            </p>

            <ul className="space-y-3">
              {filtered.map((h) => {
                const bookmarked = isHadithBookmarked(bookmarks, slug, h.number);
                const isOpen = openHadith === h.number;
                return (
                  <li
                    key={h.number}
                    className="rounded-2xl border border-border bg-card p-4 text-sm"
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground mb-2">
                      <span className="text-primary font-semibold">
                        {collection.name} · #{h.number}
                      </span>
                      <button
                        onClick={() =>
                          setBookmarks((b) =>
                            toggleHadithBookmark(b, {
                              collectionSlug: slug,
                              collectionName: collection.name,
                              number: h.number,
                              text: h.english,
                            }),
                          )
                        }
                        aria-label="Toggle bookmark"
                      >
                        {bookmarked ? (
                          <BookmarkCheck className="h-4 w-4 text-primary" />
                        ) : (
                          <Bookmark className="h-4 w-4 text-muted-foreground/50" />
                        )}
                      </button>
                    </div>
                    {h.section && (
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                        {h.section}
                      </p>
                    )}
                    {h.arabic && (
                      <p className="arabic text-lg leading-loose text-foreground mb-2">
                        {h.arabic}
                      </p>
                    )}
                    <p className="leading-relaxed">"{h.english}"</p>
                    {h.grades && (
                      <p className="text-[11px] text-muted-foreground mt-2">{h.grades}</p>
                    )}
                    <button
                      onClick={() => setOpenHadith(isOpen ? null : h.number)}
                      className="mt-3 w-full flex items-center justify-between text-xs font-semibold text-primary"
                    >
                      <span className="flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        Ask the AI
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {AI_ACTIONS.map((a) => (
                          <Link
                            key={a.label}
                            to="/assistant"
                            search={{
                              q: a.build(collection.name, h.number, h.english),
                              auto: 1,
                            }}
                            className="rounded-lg border border-border bg-background py-2 text-center text-xs font-medium active:bg-accent"
                          >
                            {a.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
