import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PencilLine, Send, Sparkle, Wand2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { ChatComposer } from "@/components/chat-composer";
import { makeId, type ChatMessage as ChatMessageType } from "@/lib/threads";
import { toast } from "sonner";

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
  const navigate = useNavigate();
  const [dept, setDept] = useState(DEPTS[0]);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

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
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  const handleAssistantTurn = (userText: string) => {
    setPending(true);
    setMessages((prev) => [
      ...prev,
      { id: makeId("m"), role: "user", content: userText, createdAt: Date.now() },
    ]);

    setTimeout(() => {
      const detected = detectDept(userText);
      const subj = suggestSubject(userText);
      const body = refineDetails(userText);
      setDraft({ dept: detected, subject: subj, details: body });

      const reply = detected
        ? `Got it. This looks like a matter for **${detected}**. I've prepared a suggested subject and a formal description on the right — click "Use draft" to fill the form, or reply with more details (dates, location, reference numbers) to refine it.`
        : `Thanks — I've drafted a subject line and a formal description on the right. Could you share which department this relates to, or add more context (location, date, reference numbers) so I can route it correctly?`;

      setMessages((prev) => [
        ...prev,
        { id: makeId("m"), role: "assistant", content: reply, createdAt: Date.now() },
      ]);
      setPending(false);
    }, 700);
  };

  const applyDraft = () => {
    if (draft.dept && DEPTS.includes(draft.dept)) setDept(draft.dept);
    if (draft.subject) setSubject(draft.subject);
    if (draft.details) setDetails(draft.details);
    toast.success("Draft applied to the form. Review and submit.");
  };

  return (
    <PageShell
      icon={PencilLine}
      eyebrow="File a complaint"
      title="Lodge a Grievance"
      description="Provide a clear subject and description. Your grievance is routed automatically to the right department."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <form
        onSubmit={(e) => {
          e.preventDefault();
          const id = `NGCP/E/2026/${Math.floor(1000000 + Math.random() * 9000000)}`;
          toast.success(`Grievance lodged. Reference: ${id}`);
          navigate({ to: "/grievances" });
        }}
        className="grid gap-6 rounded-xl border bg-card p-5"
      >
        <div className="grid gap-2">
          <label className="text-sm font-medium">Department</label>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            {DEPTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Subject</label>
          <Input value={subject} onChange={(e) => setSubject(e.target.value)} required placeholder="Brief title of your grievance" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Description</label>
          <Textarea value={details} onChange={(e) => setDetails(e.target.value)} required rows={7} placeholder="Explain your grievance in detail. Include dates, locations and reference numbers where possible." />
        </div>
        <div className="flex justify-end">
          <Button type="submit" className="bg-gov-navy hover:bg-gov-navy-deep">
            <Send className="mr-1.5 h-4 w-4" /> Submit grievance
          </Button>
        </div>
        </form>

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
            {(draft.subject || draft.details) && (
              <Button size="sm" variant="outline" onClick={applyDraft} className="h-8">
                <Wand2 className="mr-1 h-3.5 w-3.5" /> Use draft
              </Button>
            )}
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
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