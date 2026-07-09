import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  LayoutGrid,
  MessageSquare,
  MessageSquareText,
  PencilLine,
  Repeat2,
  Search,
  Handshake,
  Cog,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useThreads } from "@/hooks/use-threads";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

type TabKey = "dashboard" | "lodge" | "track" | "appeal";

const TABS: {
  key: TabKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: "/track";
}[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "lodge", label: "Lodge Grievance", icon: PencilLine },
  { key: "track", label: "Track Grievance", icon: Search, to: "/track" },
  { key: "appeal", label: "Track Appeal", icon: Repeat2 },
];

const RECENT = [
  {
    id: "HE(OE/E/2026/9131921",
    date: "26 June 2026",
    dept: "Higher Education (Ministry of Education)",
    subject: "Issues of Indian Students Abroad",
    status: "In Process",
  },
  {
    id: "HE(OE/E/2026/2678187",
    date: "26 June 2026",
    dept: "Higher Education (Ministry of Education)",
    subject: "Issues of Indian Students Abroad",
    status: "In Process",
  },
  {
    id: "MORTA/E/2026/3102645",
    date: "26 June 2026",
    dept: "Ministry of Road Transport and Highways",
    subject: "Road Safety and Accidents",
    status: "In Process",
  },
  {
    id: "DOPPW/E/2026/0044821",
    date: "24 June 2026",
    dept: "Department of Pension & Pensioners' Welfare",
    subject: "Pension disbursal delay",
    status: "Resolved",
  },
];

function Dashboard() {
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [query, setQuery] = useState("");

  const filtered = RECENT.filter(
    (r) =>
      !query ||
      r.id.toLowerCase().includes(query.toLowerCase()) ||
      r.dept.toLowerCase().includes(query.toLowerCase()) ||
      r.subject.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] bg-[oklch(0.985_0.005_285)]">
      {/* Tabs bar */}
      <div className="sticky top-14 z-30 border-b border-border/70 bg-white/95 backdrop-blur sm:top-16">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-2 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map((t) => {
            const active = tab === t.key;
            const cls = cn(
              "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:px-4",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            );
            const inner = (
              <>
                <t.icon className="h-4 w-4" />
                {t.label}
                {active && (
                  <span className="ml-1 hidden h-[3px] w-6 rounded-full bg-primary sm:inline-block" />
                )}
              </>
            );
            if (t.to) {
              return (
                <Link key={t.key} to={t.to} className={cls}>
                  {inner}
                </Link>
              );
            }
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={cls}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </div>

      {/* Watermark pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.42 0.22 275) 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, oklch(0.42 0.22 275) 0 2px, transparent 3px)",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-3 pb-24 pt-6 sm:px-6 sm:pt-8">
        {tab !== "dashboard" ? (
          <PlaceholderTab tab={tab} />
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
              <StatCard
                value="6"
                label="Total Registered Grievances"
                cta="View All"
                variant="hero"
                icon={<span className="text-2xl">▦</span>}
              />
              <StatCard value="0" label="In Process" icon={<Cog className="h-8 w-8" />} />
              <StatCard value="0" label="Resolved" icon={<Handshake className="h-8 w-8" />} />
            </div>

            {/* Quick actions — visible on all sizes, primary tap targets on mobile */}
            <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { to: "/lodge" as const, icon: PencilLine, label: "Lodge" },
                { to: "/track" as const, icon: Search, label: "Track" },
                { to: "/appeals" as const, icon: Repeat2, label: "Appeal" },
                { to: "/schemes" as const, icon: Handshake, label: "Schemes" },
              ].map((q) => (
                <Link
                  key={q.label}
                  to={q.to}
                  className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-white px-4 py-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <q.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 truncate text-sm font-semibold text-foreground">
                    {q.label}
                  </span>
                  <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </section>

            {/* Recent grievances */}
            <section className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Recent Grievances
                </h2>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    className="h-10 rounded-lg border-border bg-white pl-9"
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {filtered.map((r) => (
                  <div
                    key={r.id}
                    className="grid grid-cols-1 items-start gap-3 rounded-2xl border border-border/70 bg-white px-4 py-4 shadow-sm transition-shadow hover:shadow-md md:grid-cols-[minmax(180px,1fr)_minmax(200px,2fr)_minmax(180px,2fr)_auto] md:items-center md:px-6"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-foreground" title={r.id}>
                        {r.id}
                      </div>
                      <div className="text-xs text-muted-foreground">{r.date}</div>
                    </div>
                    <div className="min-w-0 text-sm text-foreground">
                      <span className="md:hidden text-[10px] font-semibold uppercase tracking-wide text-muted-foreground block">Department</span>
                      {r.dept}
                    </div>
                    <div className="min-w-0 text-sm text-foreground">
                      <span className="md:hidden text-[10px] font-semibold uppercase tracking-wide text-muted-foreground block">Subject</span>
                      {r.subject}
                    </div>
                    <div className="flex items-center justify-between gap-2 md:justify-end">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium",
                          r.status === "Resolved"
                            ? "text-gov-green"
                            : "text-[oklch(0.72_0.18_60)]",
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            r.status === "Resolved"
                              ? "bg-gov-green"
                              : "bg-[oklch(0.72_0.18_60)]",
                          )}
                        />
                        {r.status}
                      </span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-border bg-white py-10 text-center text-sm text-muted-foreground">
                    No grievances match your search.
                  </p>
                )}
              </div>
            </section>
          </>
        )}
      </div>

      <FloatingActions />
    </div>
  );
}

function StatCard({
  value,
  label,
  icon,
  cta,
  variant = "plain",
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
  cta?: string;
  variant?: "hero" | "plain";
}) {
  if (variant === "hero") {
    return (
      <div
        className="relative overflow-hidden rounded-3xl p-6 text-white"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.55 0.2 305), oklch(0.72 0.18 20))",
          boxShadow: "var(--shadow-elevated)",
        }}
      >
        <div className="text-6xl font-extrabold leading-none">{value}</div>
        <div className="mt-3 text-lg font-semibold">{label}</div>
        {cta && (
          <button
            type="button"
            className="mt-6 inline-flex w-full items-center justify-between rounded-full bg-white/95 px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-white"
          >
            {cta}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        )}
        <div
          aria-hidden
          className="absolute right-4 top-4 grid grid-cols-2 gap-1 opacity-70"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/70" />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="relative rounded-3xl border border-border/70 bg-[oklch(0.96_0.02_290)] p-6">
      <div className="inline-flex rounded-2xl bg-white/70 px-4 py-3 text-4xl font-extrabold text-foreground">
        {value}
      </div>
      <div className="mt-3 text-base font-medium text-foreground">{label}</div>
      <div className="absolute right-5 top-1/2 -translate-y-1/2 text-primary/80">
        {icon}
      </div>
    </div>
  );
}

function PlaceholderTab({ tab }: { tab: TabKey }) {
  const labels: Record<TabKey, string> = {
    dashboard: "Dashboard",
    lodge: "Lodge a Grievance",
    track: "Track Grievance",
    appeal: "Track Appeal",
  };
  return (
    <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-white/70 p-16 text-center">
      <div>
        <h2 className="text-xl font-semibold text-foreground">{labels[tab]}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This section is coming next.
        </p>
      </div>
    </div>
  );
}

function FloatingActions() {
  const navigate = useNavigate();
  const { newThread } = useThreads();
  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col gap-3 sm:right-6">
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
        style={{ background: "oklch(0.62 0.18 145)" }}
      >
        <MessageSquare className="h-6 w-6" />
      </a>
      <button
        type="button"
        aria-label="Open AI assistant"
        onClick={() => {
          const t = newThread();
          navigate({ to: "/chat/$threadId", params: { threadId: t.id } });
        }}
        className="grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
        style={{ background: "var(--gradient-brand)" }}
      >
        <MessageSquareText className="h-6 w-6" />
      </button>
    </div>
  );
}
