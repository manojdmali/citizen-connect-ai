import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — NEXTGEN CPGRAMS" },
      {
        name: "description",
        content:
          "Sign up or sign in to the NEXTGEN CPGRAMS AI-enabled citizen grievance portal.",
      },
      { property: "og:title", content: "Sign in — NEXTGEN CPGRAMS" },
      {
        property: "og:description",
        content:
          "AI-powered citizen grievance management for Government of India.",
      },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const proceed = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-dvh w-full bg-white text-foreground">
      <div className="mx-auto grid min-h-dvh w-full max-w-7xl grid-cols-1 lg:grid-cols-2">
        {/* Left: brand panel */}
        <section className="relative flex flex-col justify-between overflow-hidden px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(1200px 500px at -10% -20%, oklch(0.95 0.06 285 / 0.55), transparent 60%), radial-gradient(900px 500px at 110% 110%, oklch(0.93 0.07 300 / 0.45), transparent 60%), white",
            }}
          />

          <div className="flex items-center gap-3">
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-gov-navy-deep font-bold ring-1 ring-black/5"
              style={{ boxShadow: "var(--shadow-card)" }}
              aria-hidden
            >
              <span className="text-[10px] leading-tight text-center">
                भारत
                <br />
                GoI
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-[13px] text-muted-foreground">Department of</div>
              <div
                className="text-lg font-extrabold leading-tight"
                style={{ color: "oklch(0.42 0.22 275)" }}
              >
                Administrative Reforms &amp;
                <br />
                Public Grievances
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-16">
            <span
              className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-[13px] font-extrabold tracking-wide text-white"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.62 0.24 305), oklch(0.42 0.22 275))",
              }}
            >
              <span style={{ color: "oklch(0.86 0.18 95)" }}>NEXTGEN</span>
              <span>CPGRAMS</span>
            </span>
            <h1
              className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[42px]"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, oklch(0.42 0.22 275), oklch(0.48 0.24 300))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Centralised Public Grievance Redress and Monitoring System
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-14">
            <FeatureBubble
              title="Empowering Citizens, Resolving Grievances"
              subtitle="A Transparent & Efficient Platform!"
              tone="indigo"
            />
            <FeatureBubble
              title="Lodge, Track, and Resolve"
              subtitle="Seamless Grievance Redressal at Your Fingertips!"
              tone="violet"
            />
            <FeatureBubble
              title="Your Voice Matters!"
              subtitle="Submit Your Grievance & Drive Positive Change."
              tone="sky"
            />
          </div>

          <p className="mt-10 hidden text-xs text-muted-foreground lg:block">
            <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-gov-green" />
            Government verified · Encrypted end-to-end
          </p>
        </section>

        {/* Right: form panel */}
        <section className="relative flex flex-col justify-center border-t border-border bg-white px-6 py-10 sm:px-10 lg:border-l lg:border-t-0 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Welcome !
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              Sign up now to register yourself and avail the AI Enabled smart
              grievance management services at your fingertips.
            </p>

            <form onSubmit={proceed} className="mt-7 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-sm font-semibold">
                  Mobile Number
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="h-12 rounded-lg border-input bg-white"
                />
              </div>

              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                OR
                <span className="h-px flex-1 bg-border" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 rounded-lg border-input bg-white"
                />
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-lg text-base font-semibold text-white shadow-md transition-transform hover:translate-y-[-1px]"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.42 0.22 275), oklch(0.55 0.24 320))",
                }}
              >
                Proceed
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-8">
              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-border" />
                <span className="text-sm font-medium text-foreground">
                  Instead Sign up with
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <SocialButton label="Google" glyph={<GoogleGlyph />} />
                <SocialButton
                  label="Facebook"
                  glyph={
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1877F2] text-[11px] font-bold text-white">
                      f
                    </span>
                  }
                />
                <SocialButton
                  label="X"
                  glyph={
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-black text-[11px] font-bold text-white">
                      𝕏
                    </span>
                  }
                />
                <SocialButton
                  label="Jan Parichay"
                  glyph={
                    <span
                      className="grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold text-white"
                      style={{ background: "var(--gov-navy)" }}
                    >
                      JP
                    </span>
                  }
                />
              </div>
            </div>

            <p className="mt-10 text-center text-xs leading-relaxed text-muted-foreground">
              Copyright © 2026.
              <br />
              All rights reserved with DAR&amp;PG.
            </p>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link to="/" className="font-medium text-primary hover:underline">
                Continue as guest
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeatureBubble({
  title,
  subtitle,
  tone,
}: {
  title: string;
  subtitle: string;
  tone: "indigo" | "violet" | "sky";
}) {
  const ring =
    tone === "indigo"
      ? "oklch(0.55 0.2 275)"
      : tone === "violet"
        ? "oklch(0.55 0.24 305)"
        : "oklch(0.7 0.15 235)";
  const glyph =
    tone === "indigo" ? "📥" : tone === "violet" ? "💻" : "📂";
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="grid h-24 w-24 place-items-center rounded-full bg-white text-3xl ring-2"
        style={{
          boxShadow: "var(--shadow-card)",
          borderColor: ring,
          outline: `2px solid ${ring}`,
          outlineOffset: "-6px",
        }}
        aria-hidden
      >
        {glyph}
      </div>
      <div className="mt-3 text-sm font-semibold leading-snug text-foreground">
        {title}
      </div>
      <div className="text-xs leading-snug text-muted-foreground">
        {subtitle}
      </div>
    </div>
  );
}

function SocialButton({
  label,
  glyph,
}: {
  label: string;
  glyph: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-white text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
    >
      {glyph}
      <span>{label}</span>
    </button>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}