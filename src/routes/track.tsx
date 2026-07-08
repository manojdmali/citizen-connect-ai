import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock,
  Download,
  FileText,
  LayoutGrid,
  MessageSquare,
  MessageSquareText,
  PencilLine,
  Phone,
  Repeat2,
  Search,
  Sparkles,
  User2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChatComposer } from "@/components/chat-composer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Grievance — NEXTGEN CPGRAMS" },
      {
        name: "description",
        content:
          "Track the status of your grievance in real time. Chat with NEXTGEN Assistant to view timeline, officer remarks and resolution updates.",
      },
      { property: "og:title", content: "Track Grievance — NEXTGEN CPGRAMS" },
      {
        property: "og:description",
        content:
          "Real-time grievance tracking on the AI-enabled CPGRAMS 2.0 citizen portal.",
      },
    ],
  }),
  component: TrackPage,
});

type GStatus = "Open" | "In Process" | "Resolved" | "Appealed";

interface Grievance {
  id: string;
  age: string;
  dept: string;
  description: string;
  contact: string;
  remarks: string;
  status: GStatus;
  filedOn: string;
  officer: string;
  timeline: { label: string; at: string; done: boolean }[];
}

const GRIEVANCES: Grievance[] = [
  {
    id: "HE(OE/E/2026/9131921",
    age: "1 week ago",
    dept: "Higher Education (Ministry of Education)",
    description:
      "The village side school has a very bad condition to improve the school building so please get the school building repaired.",
    contact: "8888888888",
    remarks: "Pending",
    status: "Open",
    filedOn: "26 June 2026",
    officer: "Shri A. Kumar, Under Secretary",
    timeline: [
      { label: "Grievance received", at: "26 Jun, 10:12", done: true },
      { label: "Assigned to department", at: "26 Jun, 11:04", done: true },
      { label: "Under examination", at: "01 Jul, 15:20", done: true },
      { label: "Action taken report", at: "Pending", done: false },
      { label: "Grievance closed", at: "Pending", done: false },
    ],
  },
  {
    id: "HE(OE/E/2026/2678187",
    age: "1 week ago",
    dept: "Higher Education (Ministry of Education)",
    description:
      "Delay in disbursal of scholarship under the National Means-cum-Merit Scheme.",
    contact: "9999900001",
    remarks: "Forwarded to disbursement cell",
    status: "In Process",
    filedOn: "25 June 2026",
    officer: "Smt. R. Verma, Section Officer",
    timeline: [
      { label: "Grievance received", at: "25 Jun, 09:41", done: true },
      { label: "Assigned to department", at: "25 Jun, 12:20", done: true },
      { label: "Under examination", at: "28 Jun, 17:00", done: true },
      { label: "Action taken report", at: "Pending", done: false },
      { label: "Grievance closed", at: "Pending", done: false },
    ],
  },
  {
    id: "MORTA/E/2026/2102645",
    age: "1 week ago",
    dept: "Ministry of Road Transport and Highways",
    description:
      "Damaged stretch on NH-48 near Manesar causing frequent accidents. Requesting urgent resurfacing.",
    contact: "7777788888",
    remarks: "Site inspection scheduled",
    status: "In Process",
    filedOn: "24 June 2026",
    officer: "Er. V. Nair, Executive Engineer",
    timeline: [
      { label: "Grievance received", at: "24 Jun, 08:02", done: true },
      { label: "Assigned to NHAI region", at: "24 Jun, 10:15", done: true },
      { label: "Site inspection", at: "05 Jul, planned", done: false },
      { label: "Action taken report", at: "Pending", done: false },
      { label: "Grievance closed", at: "Pending", done: false },
    ],
  },
  {
    id: "MOEFA/E/2026/9507310",
    age: "1 week ago",
    dept: "Ministry of Environment, Forest & Climate Change",
    description: "Illegal tree felling reported in Aravalli buffer zone.",
    contact: "9012345678",
    remarks: "FIR lodged with local authority",
    status: "In Process",
    filedOn: "23 June 2026",
    officer: "Shri D. Rao, Conservator of Forests",
    timeline: [
      { label: "Grievance received", at: "23 Jun, 19:44", done: true },
      { label: "Assigned to state forest dept", at: "24 Jun, 09:00", done: true },
      { label: "FIR & inspection", at: "27 Jun, 14:00", done: true },
      { label: "Action taken report", at: "Pending", done: false },
      { label: "Grievance closed", at: "Pending", done: false },
    ],
  },
  {
    id: "MORTA/E/2026/6483763",
    age: "1 week ago",
    dept: "Ministry of Road Transport and Highways",
    description: "Toll plaza overcharging on Yamuna Expressway.",
    contact: "8123456789",
    remarks: "Refund initiated",
    status: "Resolved",
    filedOn: "20 June 2026",
    officer: "Shri K. Iyer, Regional Manager",
    timeline: [
      { label: "Grievance received", at: "20 Jun, 07:30", done: true },
      { label: "Assigned", at: "20 Jun, 09:12", done: true },
      { label: "Investigation", at: "22 Jun, 15:40", done: true },
      { label: "Action taken report", at: "24 Jun, 11:00", done: true },
      { label: "Grievance closed", at: "25 Jun, 10:00", done: true },
    ],
  },
  {
    id: "MOHAU/E/2026/1678768",
    age: "2 weeks ago",
    dept: "Ministry of Housing & Urban Affairs",
    description: "PMAY subsidy status not updated on portal after 90 days.",
    contact: "9876500123",
    remarks: "Awaiting bank confirmation",
    status: "In Process",
    filedOn: "18 June 2026",
    officer: "Smt. P. Deshmukh, Deputy Director",
    timeline: [
      { label: "Grievance received", at: "18 Jun, 16:10", done: true },
      { label: "Assigned to PMAY cell", at: "18 Jun, 18:00", done: true },
      { label: "Bank verification", at: "02 Jul, in progress", done: false },
      { label: "Action taken report", at: "Pending", done: false },
      { label: "Grievance closed", at: "Pending", done: false },
    ],
  },
];

const TABS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid, to: "/" as const },
  { key: "lodge", label: "Lodge Grievance", icon: PencilLine, to: "/" as const },
  { key: "track", label: "Track Grievance", icon: Search, to: "/track" as const },
  { key: "appeal", label: "Track Appeal", icon: Repeat2, to: "/" as const },
];

function TrackPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [conversation, setConversation] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);

  const selected = useMemo(
    () => GRIEVANCES.find((g) => g.id === selectedId) ?? null,
    [selectedId],
  );

  const filtered = GRIEVANCES.filter(
    (g) =>
      !query ||
      g.id.toLowerCase().includes(query.toLowerCase()) ||
      g.dept.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSend = (text: string) => {
    setConversation((prev) => [...prev, { role: "user", text }]);
    const match = GRIEVANCES.find((g) =>
      text.toLowerCase().includes(g.id.toLowerCase()),
    );
    if (match) {
      setSelectedId(match.id);
    } else {
      setConversation((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "I couldn't find that grievance ID. Please pick one from the list above or paste a valid ID like MORTA/E/2026/2102645.",
        },
      ]);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col bg-[oklch(0.985_0.005_285)]">
      {/* Tabs bar */}
      <div className="sticky top-16 z-30 border-b border-border/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-2 sm:px-6">
          {TABS.map((t) => {
            const active = t.key === "track";
            return (
              <Link
                key={t.key}
                to={t.to}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                {active && (
                  <span className="ml-1 hidden h-[3px] w-6 rounded-full bg-primary sm:inline-block" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-24 bottom-0 -z-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.42 0.22 275) 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, oklch(0.42 0.22 275) 0 2px, transparent 3px)",
          backgroundSize: "180px 180px",
        }}
      />

      {/* Chat scroll area */}
      <div className="relative mx-auto w-full max-w-5xl flex-1 px-3 pb-6 pt-6 sm:px-6">
        <AssistantLabel />

        {/* Intro card with search + grievance grid */}
        <AssistantBubble>
          <p className="text-[15px] leading-relaxed text-foreground">
            Hello! I'm{" "}
            <span className="font-semibold text-primary">NEXTGEN Assistant</span>. I
            can help you track your grievance. Please select one from the list
            below or type its ID in the chat.
          </p>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search grievance by ID or department…"
              className="h-11 rounded-xl border-border/70 bg-white pl-9"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((g) => (
              <GrievanceChip
                key={g.id}
                g={g}
                active={selectedId === g.id}
                onSelect={() => {
                  setSelectedId(g.id);
                  setConversation((prev) => [
                    ...prev,
                    { role: "user", text: g.id },
                  ]);
                }}
              />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full rounded-xl border border-dashed border-border py-6 text-center text-sm text-muted-foreground">
                No grievances match "{query}".
              </p>
            )}
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Simply tap a grievance or reply with its ID to proceed.
          </p>
        </AssistantBubble>

        {/* Conversation history */}
        {conversation.map((m, i) =>
          m.role === "user" ? (
            <UserBubble key={i}>{m.text}</UserBubble>
          ) : (
            <Fragment key={i}>
              <AssistantLabel />
              <AssistantBubble>
                <p className="text-sm text-foreground">{m.text}</p>
              </AssistantBubble>
            </Fragment>
          ),
        )}

        {/* Selected status card */}
        {selected && (
          <>
            <AssistantLabel />
            <AssistantBubble accent>
              <StatusCard g={selected} />
            </AssistantBubble>
          </>
        )}
      </div>

      <ChatComposer
        onSubmit={handleSend}
        suggestions={[
          "Show my latest grievance",
          "How do I file an appeal?",
          "Download resolution report",
        ]}
      />
    </div>
  );
}

function AssistantLabel() {
  return (
    <div className="mb-1.5 mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
      <span
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white"
        style={{ background: "var(--gradient-brand)" }}
        aria-hidden
      >
        <Sparkles className="h-3.5 w-3.5" />
      </span>
      <span
        style={{
          backgroundImage:
            "linear-gradient(90deg, oklch(0.72 0.18 20), oklch(0.55 0.24 320))",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        NEXTGEN Assistant
      </span>
    </div>
  );
}

function AssistantBubble({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-white/95 p-5 shadow-sm backdrop-blur",
        accent
          ? "border-transparent"
          : "border-[oklch(0.85_0.08_290)]",
      )}
      style={
        accent
          ? {
              backgroundImage:
                "linear-gradient(white, white), linear-gradient(135deg, oklch(0.62 0.24 305), oklch(0.72 0.18 20))",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
              border: "1.5px solid transparent",
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 flex flex-col items-end">
      <div className="mb-1 text-xs font-medium text-primary/80">You</div>
      <div
        className="max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm font-medium text-primary shadow-sm"
        style={{ background: "oklch(0.95 0.05 300)" }}
      >
        {children}
      </div>
    </div>
  );
}

function GrievanceChip({
  g,
  active,
  onSelect,
}: {
  g: Grievance;
  active: boolean;
  onSelect: () => void;
}) {
  const statusColor =
    g.status === "Resolved"
      ? "text-gov-green"
      : g.status === "Open"
        ? "text-[oklch(0.72_0.18_60)]"
        : "text-primary";
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex flex-col gap-2 rounded-xl border bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
        active
          ? "border-primary/60 ring-2 ring-primary/20"
          : "border-border/70",
      )}
    >
      <div className="flex items-start gap-2.5">
        <span
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white text-sm font-bold shadow-inner"
          style={{ background: "oklch(0.62 0.18 145)" }}
          aria-hidden
        >
          {g.status.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="break-all text-[13px] font-semibold leading-tight text-foreground">
            {g.id}
          </div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">{g.age}</div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-md border border-current/20 bg-current/5 px-2 py-0.5 text-[10px] font-semibold",
            statusColor,
          )}
        >
          {g.status}
        </span>
      </div>
    </button>
  );
}

function StatusCard({ g }: { g: Grievance }) {
  const statusTone: Record<GStatus, string> = {
    Open: "oklch(0.72 0.18 60)",
    "In Process": "oklch(0.55 0.2 275)",
    Resolved: "oklch(0.62 0.18 145)",
    Appealed: "oklch(0.55 0.24 320)",
  };
  const tone = statusTone[g.status];

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Grievance status
            </div>
            <div className="text-base font-semibold text-foreground">
              {g.id}
            </div>
          </div>
        </div>
        <Badge
          className="gap-1.5 border-0 px-3 py-1 text-[12px] font-semibold text-white"
          style={{ backgroundColor: tone }}
        >
          <CircleDot className="h-3 w-3" />
          {g.status}
        </Badge>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoRow icon={<Building2 className="h-4 w-4" />} label="Department">
          {g.dept}
        </InfoRow>
        <InfoRow icon={<Calendar className="h-4 w-4" />} label="Filed on">
          {g.filedOn}
        </InfoRow>
        <InfoRow icon={<User2 className="h-4 w-4" />} label="Officer in charge">
          {g.officer}
        </InfoRow>
        <InfoRow icon={<Phone className="h-4 w-4" />} label="Contact">
          {g.contact}
        </InfoRow>
      </div>

      <div className="mt-4 rounded-xl bg-[oklch(0.97_0.02_290)] p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Description
        </div>
        <p className="mt-1 text-sm leading-relaxed text-foreground">
          {g.description}
        </p>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-white p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> Progress timeline
        </div>
        <ol className="relative space-y-4 pl-6">
          <span
            aria-hidden
            className="absolute left-[9px] top-1 bottom-1 w-px bg-border"
          />
          {g.timeline.map((s, i) => (
            <li key={i} className="relative">
              <span
                className={cn(
                  "absolute -left-[22px] top-0.5 grid h-5 w-5 place-items-center rounded-full ring-4 ring-white",
                  s.done ? "bg-gov-green text-white" : "bg-muted text-muted-foreground",
                )}
                aria-hidden
              >
                {s.done ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <CircleDot className="h-3 w-3" />
                )}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={cn(
                    "text-sm",
                    s.done ? "font-medium text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.label}
                </span>
                <span className="text-xs text-muted-foreground">{s.at}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          size="sm"
          className="rounded-full text-white shadow-md"
          style={{ background: "var(--gradient-brand)" }}
        >
          <Download className="mr-1.5 h-4 w-4" />
          Download report
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Repeat2 className="mr-1.5 h-4 w-4" />
          File appeal
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="rounded-full text-primary hover:bg-primary/5"
        >
          <MessageSquareText className="mr-1.5 h-4 w-4" />
          Ask assistant
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 text-xs text-foreground">
        <ArrowRight className="mt-0.5 h-3.5 w-3.5 text-primary" />
        <span>
          <b>Officer remarks:</b> {g.remarks}
        </span>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="text-sm text-foreground">{children}</div>
      </div>
    </div>
  );
}

// Silence unused import warnings for icons referenced only in future variants.
void MessageSquare;