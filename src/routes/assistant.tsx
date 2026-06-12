import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { z } from "zod";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { useLocal } from "@/lib/storage";
import { Send, Sparkles, RotateCcw } from "lucide-react";

const searchSchema = z.object({
  q: z.string().optional(),
  auto: z.coerce.number().optional(),
});

export const Route = createFileRoute("/assistant")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Islamic AI Assistant — Quran First" },
      {
        name: "description",
        content: "Ask any Islamic question and get answers with Quran and Hadith evidence.",
      },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell>
        <Assistant />
      </AppShell>
    </OnboardingGate>
  ),
});

const SUGGESTIONS = [
  "Is seeking knowledge important?",
  "What is the reward for reading the Quran daily?",
  "How should I make tawbah?",
  "What is the virtue of Surah Al-Kahf on Friday?",
];

function Assistant() {
  const search = Route.useSearch();
  const [stored, setStored] = useLocal<UIMessage[]>("qf:chat", []);
  const [transport] = useState(() => new DefaultChatTransport({ api: "/api/chat" }));
  const { messages, sendMessage, status, setMessages } = useChat({
    id: "main",
    messages: stored,
    transport,
  });
  const [input, setInput] = useState(search.q && !search.auto ? search.q : "");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const autoSent = useRef(false);

  // Auto-send when arriving with ?q=...&auto=1
  useEffect(() => {
    if (autoSent.current) return;
    if (search.q && search.auto === 1) {
      autoSent.current = true;
      void sendMessage({ text: search.q });
    }
  }, [search.q, search.auto, sendMessage]);

  useEffect(() => {
    if (status === "ready") setStored(messages);
  }, [messages, status, setStored]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const loading = status === "submitted" || status === "streaming";

  function submit() {
    const t = input.trim();
    if (!t || loading) return;
    void sendMessage({ text: t });
    setInput("");
  }

  function reset() {
    setMessages([]);
    setStored([]);
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-5rem)]">
      <PageHeader title="Islamic AI" subtitle="Quran · Hadith · Explanation · References" />
      <div className="px-5 flex justify-end -mt-2 mb-2">
        {messages.length > 0 && (
          <button onClick={reset} className="text-xs text-muted-foreground flex items-center gap-1">
            <RotateCcw className="h-3 w-3" /> Clear
          </button>
        )}
      </div>

      <div className="flex-1 px-5 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 flex gap-3">
              <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                Ask anything about Islam. Replies include Quran evidence, hadith evidence,
                explanation, and references. For personal rulings, consult a qualified scholar.
              </p>
            </div>
            <div className="grid gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage({ text: s })}
                  className="text-left text-sm rounded-xl border border-border bg-card px-4 py-3 active:bg-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => {
          const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
          if (m.role === "user") {
            return (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary text-primary-foreground px-4 py-2.5 text-sm whitespace-pre-wrap">
                  {text}
                </div>
              </div>
            );
          }
          return (
            <div
              key={m.id}
              className="rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed [&_h2]:text-primary [&_h2]:font-semibold [&_h2]:text-base [&_h2]:mt-3 [&_h2]:mb-1 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:bg-primary/5 [&_blockquote]:pl-3 [&_blockquote]:py-1 [&_blockquote]:my-2 [&_blockquote]:rounded-r [&_p]:my-1.5 [&_strong]:text-foreground [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_li]:my-0.5"
            >
              <ReactMarkdown>{text || "…"}</ReactMarkdown>
            </div>
          );
        })}

        {status === "submitted" && (
          <div className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
            <span className="inline-flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:120ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce [animation-delay:240ms]" />
            </span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-20 inset-x-0 px-5 pt-3 pb-3 bg-gradient-to-t from-background via-background to-background/0">
        <div className="flex items-end gap-2 rounded-2xl border border-input bg-card p-2 shadow-sm">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="Ask an Islamic question…"
            className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none max-h-32"
          />
          <button
            onClick={submit}
            disabled={loading || !input.trim()}
            className="h-9 w-9 rounded-xl bg-primary text-primary-foreground grid place-items-center disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
