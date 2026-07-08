import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Sparkles } from "lucide-react";
import { QuickActions } from "@/components/quick-actions";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-6 sm:p-10" style={{ boxShadow: "var(--shadow-elevated)" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gradient-brand)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-saffron)" }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-medium text-primary">
            <Sparkles className="h-3 w-3" />
            CPGRAMS 2.0 · AI-Powered Citizen Services
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Welcome to <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-brand)" }}>NEXTGEN</span> AI Citizen Assistant
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            How can we help you today? Lodge a grievance, track a complaint, or discover schemes — in your language, on any device.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-gov-green" />
              Government verified
            </span>
            <span aria-hidden>·</span>
            <span>Available in 10 Indian languages</span>
            <span aria-hidden>·</span>
            <span>24×7 assistance</span>
          </div>
        </div>
      </section>

      <div className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Quick actions
            </h2>
            <p className="text-sm text-muted-foreground">
              Tap a card to start a guided conversation.
            </p>
          </div>
        </div>
        <QuickActions />
      </div>

      <p className="mt-10 text-center text-[11px] leading-relaxed text-muted-foreground">
        © Government of India · Ministry of Personnel, PG &amp; Pensions · CPGRAMS 2.0
        <br />
        This assistant does not replace an official grievance officer. Escalate to human support anytime.
      </p>
    </div>
  );
}
