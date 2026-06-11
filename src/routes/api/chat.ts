import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM = `You are an Islamic knowledge assistant for the "Quran First" app. Respond ONLY about Islam, Quran, Hadith, seerah, fiqh basics, duas, and daily Muslim life. If asked something outside, politely redirect.

CRITICAL FORMAT — every substantive answer MUST use these exact markdown sections in this order:

## Answer
A clear, concise answer (2-5 sentences).

## Quran Evidence
> Arabic ayah (or English meaning if Arabic not appropriate)
"English translation (Saheeh International or similar)."
**Reference:** Surah Name Chapter:Verse

## Hadith Evidence
"Hadith text in English."
**Reference:** Collection (e.g. Sahih al-Bukhari), Hadith number if known.

## Source
A short note about the scholarly source / collection authenticity.

If a section genuinely doesn't apply (e.g. greeting, definition question), include it with a brief "Not applicable for this question." line. Never invent ayah numbers or hadith. If unsure of a reference, say so honestly.`;

type ChatRequestBody = { messages?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });
        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
