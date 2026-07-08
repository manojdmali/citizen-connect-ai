import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Flower2, Grid3X3, PencilLine, Sparkle, Wand2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { ChatComposer } from "@/components/chat-composer";
import {
  makeId,
  type ChatAttachment,
  type ChatMessage as ChatMessageType,
} from "@/lib/threads";
import { toast } from "sonner";

type ChatPattern = "mandala" | "lotus" | "plain";

const PATTERN_STORAGE_KEY = "cpgrams-chat-pattern";

const PATTERN_OPTIONS: { value: ChatPattern; label: string; icon: React.ElementType }[] = [
  { value: "mandala", label: "Mandala", icon: Sparkle },
  { value: "lotus", label: "Lotus", icon: Flower2 },
  { value: "plain", label: "Plain", icon: Grid3X3 },
];

function patternClass(pattern: ChatPattern): string {
  switch (pattern) {
    case "lotus":
      return "chat-pattern-base chat-pattern-lotus";
    case "plain":
      return "chat-pattern-base chat-pattern-plain";
    default:
      return "chat-pattern-base chat-pattern";
  }
}

export const Route = createFileRoute("/lodge")({
  head: () => ({
    meta: [
      { title: "Lodge a Grievance — NEXTGEN CPGRAMS" },
      { name: "description", content: "File a new grievance with the Government of India in minutes." },
    ],
  }),
  component: LodgePage,
});

const DEPTS = [
  "Higher Education",
  "Housing & Urban Affairs",
  "Personnel & Training",
  "Ministry of Railways",
  "Health & Family Welfare",
  "Rural Development",
];

interface Draft {
  dept?: string;
  subject?: string;
  details?: string;
}

const SUGGESTIONS = [
  "Street light not working in my locality",
  "Delay in scholarship disbursement",
  "Ration card correction pending",
  "Train coach cleanliness complaint",
];

function detectDept(text: string): string | undefined {
  const t = text.toLowerCase();
  if (/(train|railway|coach|irctc|station)/.test(t)) return "Ministry of Railways";
  if (/(school|college|scholar|university|educat)/.test(t)) return "Higher Education";
  if (/(hospital|health|medic|ayushman|doctor|clinic)/.test(t)) return "Health & Family Welfare";
  if (/(road|street light|garbage|drain|munic|urban|housing|slum)/.test(t)) return "Housing & Urban Affairs";
  if (/(pension|dopt|posting|officer|govt employee)/.test(t)) return "Personnel & Training";
  if (/(village|rural|panchayat|mgnrega|farm)/.test(t)) return "Rural Development";
  return undefined;
}

function suggestSubject(text: string): string {
  const first = text.split(/[.!?\n]/)[0]?.trim() ?? text.trim();
  const clipped = first.length > 80 ? first.slice(0, 77) + "…" : first;
  return clipped.charAt(0).toUpperCase() + clipped.slice(1);
}

function refineDetails(text: string): string {
  const trimmed = text.trim();
  const preface = "Respected Sir/Madam,\n\nI would like to bring to your attention the following matter:\n\n";
  const closing =
    "\n\nKindly look into the matter at the earliest and take appropriate action. I shall be grateful for a prompt response.\n\nRegards,\nA concerned citizen";
  return preface + trimmed + closing;
}

function LodgePage() {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: makeId("m"),
      role: "assistant",
      content:
        "Namaste 🙏 I'm the NEXTGEN Assistant. Describe your grievance in your own words — I'll auto-detect the right department, suggest a subject line and draft a polished description you can review before submitting.",
      createdAt: Date.now(),
    },
  ]);
  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState<Draft>({});
  const [pattern, setPattern] = useState<ChatPattern>("mandala");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PATTERN_STORAGE_KEY) as ChatPattern | null;
      if (saved && ["mandala", "lotus", "plain"].includes(saved)) {
        setPattern(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PATTERN_STORAGE_KEY, pattern);
    } catch {
      // ignore storage errors
    }
  }, [pattern]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  const handleAssistantTurn = (userText: string, attachments?: ChatAttachment[]) => {
    setPending(true);
    const hasFiles = !!attachments && attachments.length > 0;
    const displayText =
      userText || (hasFiles ? `Shared ${attachments!.length} file(s) for review.` : "");
    setMessages((prev) => [
      ...prev,
      {
        id: makeId("m"),
        role: "user",
        content: displayText,
        createdAt: Date.now(),
        attachments,
      },
    ]);

    setTimeout(() => {
      let reply: string;
      if (userText) {
        const detected = detectDept(userText);
        const subj = suggestSubject(userText);
        const body = refineDetails(userText);
        setDraft({ dept: detected, subject: subj, details: body });
        reply = detected
          ? `Got it. This looks like a matter for **${detected}**${
              hasFiles ? `, and I've noted ${attachments!.length} attachment(s) as supporting evidence` : ""
            }. I've prepared a polished draft — click "Use draft" when you're ready to submit.`
          : `Thanks — I've drafted a subject line and formal description${
              hasFiles ? ` and attached your ${attachments!.length} file(s)` : ""
            }. Could you share which department this relates to, or add more context so I can route it correctly?`;
      } else {
        reply = `I've received ${attachments!.length} attachment(s). Please add a short description of the issue so I can draft the grievance for you.`;
      }

      setMessages((prev) => [
        ...prev,
        { id: makeId("m"), role: "assistant", content: reply, createdAt: Date.now() },
      ]);
      setPending(false);
    }, 700);
  };

  const applyDraft = () => {
    const id = `NGCP/E/2026/${Math.floor(1000000 + Math.random() * 9000000)}`;
    toast.success(`Draft ready. Grievance reference: ${id}`);
  };

  return (
    <PageShell
      icon={PencilLine}
      eyebrow="File a complaint"
      title="Lodge a Grievance"
      description="Provide a clear subject and description. Your grievance is routed automatically to the right department."
    >
      <div className="mx-auto w-full max-w-3xl">
        <aside className="flex h-[640px] flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
          <header className="flex items-center justify-between gap-2 border-b bg-gradient-to-r from-gov-navy/5 to-transparent px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gov-navy text-primary-foreground">
                <Sparkle className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold leading-tight">Smart Drafting Assistant</div>
                <div className="text-[11px] text-muted-foreground">Describe it. I'll draft it.</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Select value={pattern} onValueChange={(v) => setPattern(v as ChatPattern)}>
                <SelectTrigger
                  aria-label="Chat background"
                  className="h-8 w-auto gap-2 border-dashed bg-background/70 px-2 text-xs hover:bg-accent"
                >
                  {(() => {
                    const option = PATTERN_OPTIONS.find((o) => o.value === pattern);
                    const Icon = option?.icon ?? Sparkle;
                    return <Icon className="h-3.5 w-3.5 text-gov-navy" />;
                  })()}
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent align="end" className="min-w-[140px]">
                  {PATTERN_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value} className="text-xs">
                      <span className="flex items-center gap-2">
                        <o.icon className="h-3.5 w-3.5 text-gov-navy" />
                        {o.label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {(draft.subject || draft.details) && (
                <Button size="sm" variant="outline" onClick={applyDraft} className="h-8">
                  <Wand2 className="mr-1 h-3.5 w-3.5" /> Use draft
                </Button>
              )}
            </div>
          </header>

          <div ref={scrollRef} className={`${patternClass(pattern)} flex-1 space-y-4 overflow-y-auto px-4 py-4`}>
            {messages.map((m) => (
              <ChatMessage key={m.id} message={m} />
            ))}
            {pending && <TypingIndicator />}
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 border-t px-3 py-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAssistantTurn(s)}
                  className="rounded-full border bg-background px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="border-t p-2">
            <ChatComposer onSubmit={handleAssistantTurn} disabled={pending} />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}