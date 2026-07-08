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
  Gavel,
  LayoutGrid,
  MessageSquareText,
  PencilLine,
  Phone,
  Repeat2,
  Scale,
  Search,
  Sparkles,
  User2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChatComposer } from "@/components/chat-composer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/appeals")({
  head: () => ({
    meta: [
      { title: "Track Appeal — NEXTGEN CPGRAMS" },
      {
        name: "description",
        content:
          "Track appeals filed against grievance resolutions. Chat with NEXTGEN Assistant to view hearing dates, appellate authority remarks and final orders.",
      },
      { property: "og:title", content: "Track Appeal — NEXTGEN CPGRAMS" },
      {
        property: "og:description",
        content:
          "Real-time appeal tracking on the AI-enabled CPGRAMS 2.0 citizen portal.",
      },
    ],
  }),
  component: AppealsPage,
});

type AStatus = "Filed" | "Under Review" | "Hearing Scheduled" | "Disposed";

interface Appeal {
  id: string;
  grievanceId: string;
  age: string;
  dept: string;
  reason: string;
  contact: string;
  remarks: string;
  status: AStatus;
  filedOn: string;
  authority: string;
  hearingOn: string;
  timeline: { label: string; at: string; done: boolean }[];
}

const APPEALS: Appeal[] = [
  {
    id: "APL/HE/2026/9131921",
    grievanceId: "HE(OE/E/2026/9131921",
    age: "3 days ago",
    dept: "Higher Education (Ministry of Education)",
    reason:
      "Resolution unsatisfactory — school building repairs not initiated despite closure note. Requesting reopening and site inspection.",
    contact: "8888888888",
    remarks: "Assigned to Appellate Authority",
    status: "Under Review",
    filedOn: "05 July 2026",
    authority: "Shri M. Bansal, Joint Secretary (Appellate)",
    hearingOn: "Yet to be scheduled",
    timeline: [
      { label: "Appeal filed", at: "05 Jul, 09:22", done: true },
      { label: "Appeal accepted", at: "05 Jul, 12:40", done: true },
      { label: "Assigned to appellate authority", at: "06 Jul, 10:00", done: true },
      { label: "Hearing scheduled", at: "Pending", done: false },
      { label: "Final order issued", at: "Pending", done: false },
    ],
  },
  {
    id: "APL/DOPT/2026/7710021",
    grievanceId: "DOPT/E/2026/7710021",
    age: "1 week ago",
    dept: "Department of Personnel & Training",
    reason:
      "Officer response addressed only part of the complaint. Requesting review of the transfer order procedure.",
    contact: "9999900001",
    remarks: "Hearing scheduled at Nirman Bhawan",
    status: "Hearing Scheduled",
    filedOn: "01 July 2026",
    authority: "Smt. K. Menon, Director (Appellate)",
    hearingOn: "12 Jul, 11:30",
    timeline: [
      { label: "Appeal filed", at: "01 Jul, 14:10", done: true },
      { label: "Appeal accepted", at: "01 Jul, 16:00", done: true },
      { label: "Assigned to appellate authority", at: "02 Jul, 09:30", done: true },
      { label: "Hearing scheduled", at: "05 Jul, 15:00", done: true },
      { label: "Final order issued", at: "Pending", done: false },
    ],
  },
  {
    id: "APL/MOHUA/2026/8821004",
    grievanceId: "MOHUA/E/2026/8821004",
    age: "2 weeks ago",
    dept: "Ministry of Housing & Urban Affairs",
    reason:
      "PMAY subsidy calculation error not rectified in first resolution. Seeking recomputation as per revised norms.",
    contact: "9876500123",
    remarks: "Final order issued in favour of appellant",
    status: "Disposed",
    filedOn: "20 June 2026",
    authority: "Shri R. Sharma, Additional Secretary",
    hearingOn: "28 Jun, 11:00",
    timeline: [
      { label: "Appeal filed", at: "20 Jun, 08:45", done: true },
      { label: "Appeal accepted", at: "20 Jun, 11:20", done: true },
      { label: "Assigned to appellate authority", at: "21 Jun, 10:00", done: true },
      { label: "Hearing scheduled", at: "24 Jun, 16:00", done: true },
      { label: "Final order issued", at: "30 Jun, 12:00", done: true },
    ],
  },
  {
    id: "APL/MORTA/2026/2102645",
    grievanceId: "MORTA/E/2026/2102645",
    age: "5 days ago",
    dept: "Ministry of Road Transport and Highways",
    reason:
      "Resurfacing action taken report incomplete — only patchwork observed. Requesting independent inspection.",
    contact: "7777788888",
    remarks: "Under initial review",
    status: "Filed",
    filedOn: "03 July 2026",
    authority: "To be assigned",
    hearingOn: "Yet to be scheduled",
    timeline: [
      { label: "Appeal filed", at: "03 Jul, 18:02", done: true },
      { label: "Appeal accepted", at: "Pending", done: false },
      { label: "Assigned to appellate authority", at: "Pending", done: false },
      { label: "Hearing scheduled", at: "Pending", done: false },
      { label: "Final order issued", at: "Pending", done: false },
    ],
  },
  {
    id: "APL/RAILW/2026/5511900",
    grievanceId: "RAILW/E/2026/5511900",
    age: "3 weeks ago",
    dept: "Ministry of Railways",
    reason:
      "Refund for cancelled Tatkal ticket not processed. Seeking directive to zonal railway.",
    contact: "8123456789",
    remarks: "Refund processed with interest",
    status: "Disposed",
    filedOn: "12 June 2026",
    authority: "Shri A. Mishra, Executive Director (PG)",
    hearingOn: "22 Jun, 10:00",
    timeline: [
      { label: "Appeal filed", at: "12 Jun, 09:00", done: true },
      { label: "Appeal accepted", at: "12 Jun, 11:15", done: true },
      { label: "Assigned to appellate authority", at: "13 Jun, 10:00", done: true },
      { label: "Hearing scheduled", at: "18 Jun, 14:00", done: true },
      { label: "Final order issued", at: "25 Jun, 11:00", done: true },
    ],
  },
  {
    id: "APL/MOEFA/2026/9507310",
    grievanceId: "MOEFA/E/2026/9507310",
    age: "1 week ago",
    dept: "Ministry of Environment, Forest & Climate Change",
    reason:
      "FIR filed but no follow-up on Aravalli felling. Requesting escalation to Chief Conservator.",
    contact: "9012345678",
    remarks: "Site re-inspection ordered",
    status: "Under Review",
    filedOn: "30 June 2026",
    authority: "Dr. S. Iyer, Principal CCF (Appellate)",
    hearingOn: "Yet to be scheduled",
    timeline: [
      { label: "Appeal filed", at: "30 Jun, 20:15", done: true },
      { label: "Appeal accepted", at: "01 Jul, 09:30", done: true },
      { label: "Assigned to appellate authority", at: "02 Jul, 11:00", done: true },
      { label: "Hearing scheduled", at: "Pending", done: false },
      { label: "Final order issued", at: "Pending", done: false },
    ],
  },
];

const TABS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid, to: "/" as const },
  { key: "lodge", label: "Lodge Grievance", icon: PencilLine, to: "/lodge" as const },
  { key: "track", label: "Track Grievance", icon: Search, to: "/track" as const },
  { key: "appeal", label: "Track Appeal", icon: Repeat2, to: "/appeals" as const },
];

function AppealsPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [conversation, setConversation] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);

  const selected = useMemo(
    () => APPEALS.find((a) => a.id === selectedId) ?? null,
    [selectedId],
  );

  const filtered = APPEALS.filter(
    (a) =>
      !query ||
      a.id.toLowerCase().includes(query.toLowerCase()) ||
      a.grievanceId.toLowerCase().includes(query.toLowerCase()) ||
      a.dept.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSend = (text: string) => {
    setConversation((prev) => [...prev, { role: "user", text }]);
    const match = APPEALS.find(
      (a) =>
        text.toLowerCase().includes(a.id.toLowerCase()) ||
        text.toLowerCase().includes(a.grievanceId.toLowerCase()),
    );
    if (match) {
      setSelectedId(match.id);
    } else {
      setConversation((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "I couldn't find that appeal. Please pick one from the list above or paste an appeal / grievance ID like APL/DOPT/2026/7710021.",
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
            const active = t.key === "appeal";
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

        <AssistantBubble>
          <p className="text-[15px] leading-relaxed text-foreground">
            Hello! I'm{" "}
            <span className="font-semibold text-primary">NEXTGEN Assistant</span>. I
            can help you track your appeals. Pick an appeal from the list or type
            an appeal / grievance ID in the chat.
          </p>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search appeals by ID, grievance or department…"
              className="h-11 rounded-xl border-border/70 bg-white pl-9"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((a) => (
              <AppealChip
                key={a.id}
                a={a}
                active={selectedId === a.id}
                onSelect={() => {
                  setSelectedId(a.id);
                  setConversation((prev) => [
                    ...prev,
                    { role: "user", text: a.id },
                  ]);
                }}
              />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full rounded-xl border border-dashed border-border py-6 text-center text-sm text-muted-foreground">
                No appeals match "{query}".
              </p>
            )}
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Simply tap an appeal or reply with its ID to proceed.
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
              <AppealStatusCard a={selected} />
            </AssistantBubble>
          </>
        )}
      </div>

      <ChatComposer
        onSubmit={handleSend}
        suggestions={[
          "Show my latest appeal",
          "When is my next hearing?",
          "Download final order",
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
        accent ? "border-transparent" : "border-[oklch(0.85_0.08_290)]",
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

function AppealChip({
  a,
  active,
  onSelect,
}: {
  a: Appeal;
  active: boolean;
  onSelect: () => void;
}) {
  const statusColor =
    a.status === "Disposed"
      ? "text-gov-green"
      : a.status === "Filed"
        ? "text-[oklch(0.72_0.18_60)]"
        : a.status === "Hearing Scheduled"
          ? "text-[oklch(0.55_0.24_320)]"
          : "text-primary";
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex flex-col gap-2 rounded-xl border bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
        active ? "border-primary/60 ring-2 ring-primary/20" : "border-border/70",
      )}
    >
      <div className="flex items-start gap-2.5">
        <span
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white shadow-inner"
          style={{ background: "oklch(0.55 0.2 275)" }}
          aria-hidden
        >
          <Gavel className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="break-all text-[13px] font-semibold leading-tight text-foreground">
            {a.id}
          </div>
          <div className="mt-0.5 break-all text-[10.5px] text-muted-foreground">
            vs {a.grievanceId}
          </div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">{a.age}</div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-md border border-current/20 bg-current/5 px-2 py-0.5 text-[10px] font-semibold",
            statusColor,
          )}
        >
          {a.status}
        </span>
      </div>
    </button>
  );
}

function AppealStatusCard({ a }: { a: Appeal }) {
  const statusTone: Record<AStatus, string> = {
    Filed: "oklch(0.72 0.18 60)",
    "Under Review": "oklch(0.55 0.2 275)",
    "Hearing Scheduled": "oklch(0.55 0.24 320)",
    Disposed: "oklch(0.62 0.18 145)",
  };
  const tone = statusTone[a.status];

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Scale className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Appeal status
            </div>
            <div className="break-all text-base font-semibold text-foreground">
              {a.id}
            </div>
            <div className="mt-0.5 break-all text-[11px] text-muted-foreground">
              Against grievance {a.grievanceId}
            </div>
          </div>
        </div>
        <Badge
          className="gap-1.5 border-0 px-3 py-1 text-[12px] font-semibold text-white"
          style={{ backgroundColor: tone }}
        >
          <CircleDot className="h-3 w-3" />
          {a.status}
        </Badge>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InfoRow icon={<Building2 className="h-4 w-4" />} label="Department">
          {a.dept}
        </InfoRow>
        <InfoRow icon={<Calendar className="h-4 w-4" />} label="Filed on">
          {a.filedOn}
        </InfoRow>
        <InfoRow icon={<User2 className="h-4 w-4" />} label="Appellate authority">
          {a.authority}
        </InfoRow>
        <InfoRow icon={<Gavel className="h-4 w-4" />} label="Hearing">
          {a.hearingOn}
        </InfoRow>
        <InfoRow icon={<Phone className="h-4 w-4" />} label="Contact">
          {a.contact}
        </InfoRow>
      </div>

      <div className="mt-4 rounded-xl bg-[oklch(0.97_0.02_290)] p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Reason for appeal
        </div>
        <p className="mt-1 text-sm leading-relaxed text-foreground">{a.reason}</p>
      </div>

      <div className="mt-4 rounded-xl border border-border/70 bg-white p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> Appeal timeline
        </div>
        <ol className="relative space-y-4 pl-6">
          <span
            aria-hidden
            className="absolute left-[9px] top-1 bottom-1 w-px bg-border"
          />
          {a.timeline.map((s, i) => (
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
          Download order
        </Button>
        <Button
          asChild
          size="sm"
          variant="outline"
          className="rounded-full border-primary/40 text-primary hover:bg-primary/5"
        >
          <Link to="/track">
            <Search className="mr-1.5 h-4 w-4" />
            View original grievance
          </Link>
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
          <b>Appellate authority remarks:</b> {a.remarks}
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