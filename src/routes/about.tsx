import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { OnboardingGate } from "@/components/OnboardingGate";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Mail, Phone, Copy, Check, ArrowLeft, Heart, Code, Globe } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Developer — Quran First" },
      { name: "description", content: "Meet JIJJI, the developer behind Quran First." },
    ],
  }),
  component: () => (
    <OnboardingGate>
      <AppShell hideNav>
        <AboutDeveloper />
      </AppShell>
    </OnboardingGate>
  ),
});

const EMAIL = "abduljijji4@gmail.com";
const PHONE = "08032500041";

function AboutDeveloper() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Failed to copy");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader title="About the Developer" back="/more" />

      <div className="px-5 flex-1 flex flex-col">
        {/* Hero card */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 text-center">
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, color-mix(in oklch, var(--primary) 20%, transparent) 0%, transparent 50%), radial-gradient(circle at 80% 80%, color-mix(in oklch, var(--gold) 18%, transparent) 0%, transparent 50%)",
            }}
          />
          <div className="relative z-10">
            <div className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground grid place-items-center text-2xl font-bold shadow-lg shadow-primary/20">
              J
            </div>
            <h2 className="mt-4 text-xl font-bold tracking-tight">JIJJI</h2>
            <p className="text-sm text-muted-foreground mt-1">Developer & Creator</p>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Code className="h-3.5 w-3.5" />
              <span>Engineering with intention</span>
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-5 space-y-3">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 active:scale-[0.99] transition-transform"
          >
            <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
              <p className="text-sm font-medium truncate">{EMAIL}</p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                copyToClipboard(EMAIL, "email");
              }}
              className="h-9 w-9 rounded-lg border border-border bg-background grid place-items-center text-muted-foreground hover:text-foreground transition-colors shrink-0"
              aria-label="Copy email"
            >
              {copiedEmail ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </button>
          </a>

          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 active:scale-[0.99] transition-transform"
          >
            <div className="h-11 w-11 rounded-xl bg-gold/15 text-gold-foreground grid place-items-center shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
              <p className="text-sm font-medium truncate">{PHONE}</p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                copyToClipboard(PHONE, "phone");
              }}
              className="h-9 w-9 rounded-lg border border-border bg-background grid place-items-center text-muted-foreground hover:text-foreground transition-colors shrink-0"
              aria-label="Copy phone number"
            >
              {copiedPhone ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </button>
          </a>
        </div>

        {/* Action buttons */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button asChild className="rounded-xl h-11">
            <a href={`mailto:${EMAIL}?subject=Quran%20First%20—%20Feedback`}>
              <Mail className="h-4 w-4" />
              Email Developer
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-xl h-11">
            <a href={`tel:${PHONE}`}>
              <Phone className="h-4 w-4" />
              Contact Developer
            </a>
          </Button>
        </div>

        {/* Support note */}
        <div className="mt-5 rounded-2xl border border-border bg-card p-4">
          <p className="text-sm font-medium">Support & Collaboration</p>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            Reach out for bug reports, feature requests, feedback, or collaboration ideas. Every message is read with care and gratitude.
          </p>
        </div>

        {/* Footer spacer for bottom nav */}
        <div className="flex-1" />
      </div>

      {/* Subtle footer */}
      <div className="py-5 text-center">
        <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
          Created with <Heart className="h-3 w-3 text-destructive fill-current" /> by JIJJI
        </p>
      </div>
    </div>
  );
}
