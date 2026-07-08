import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { ChatComposer } from "@/components/chat-composer";
import { useThreads } from "@/hooks/use-threads";
import { Landmark, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/chat/$threadId")({
  component: ChatThreadPage,
});

const SUGGESTIONS = [
  "There is no electricity in my village",
  "I want to check my pension status",
  "Water supply issue in my area",
  "Show me schemes for farmers",
];

function cannedReply(userText: string): string {
  const t = userText.toLowerCase();
  if (t.includes("electric") || t.includes("power") || t.includes("bijli"))
    return "I've identified this as a Ministry of Power issue. Would you like me to draft a grievance? I'll ask for your location and a brief description.";
  if (t.includes("pension"))
    return "I can help you check pension status. Please share your PPO number or Aadhaar-linked reference so we can look it up with the Department of Pension & Pensioners' Welfare.";
  if (t.includes("water"))
    return "This appears to be a state Jal Shakti / Water Supply issue. Could you confirm your district so I can route it to the correct authority?";
  if (t.includes("scheme") || t.includes("farmer"))
    return "I can suggest schemes based on your profile. Are you looking for schemes for farmers, students, women entrepreneurs, or senior citizens?";
  if (t.includes("track") || t.includes("status"))
    return "Please share your grievance/appeal registration number (e.g. PMOPG/E/2024/0012345) and I'll fetch the latest status.";
  return "Thank you for sharing that. I'll help you take the next step — could you tell me your state and district so I can route this to the right department?";
}

function ChatThreadPage() {
  const { threadId } = Route.useParams();
  const navigate = useNavigate();
  const { threads, appendMessage } = useThreads();
  const [pending, setPending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const thread = useMemo(() => threads.find((t) => t.id === threadId), [threads, threadId]);

  // If thread doesn't exist (deleted or bad URL), go home
  useEffect(() => {
    if (threads.length > 0 && !thread) {
      navigate({ to: "/" });
    }
  }, [thread, threads.length, navigate]);

  // Auto-scroll on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [thread?.messages.length, pending]);

  // Kick off assistant reply if the last message is from the user
  useEffect(() => {
    if (!thread) return;
    const last = thread.messages[thread.messages.length - 1];
    if (!last || last.role !== "user" || pending) return;
    setPending(true);
    const reply = cannedReply(last.content);
    const timer = setTimeout(() => {
      appendMessage(thread.id, { role: "assistant", content: reply });
      setPending(false);
    }, 900);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thread?.messages.length, thread?.id]);

  const send = (text: string) => {
    if (!thread) return;
    appendMessage(thread.id, { role: "user", content: text });
  };

  if (!thread) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-muted-foreground">
        Loading conversation…
      </div>
    );
  }

  const showEmpty = thread.messages.length === 0;

  return (
    <div className="flex h-[calc(100dvh-4rem)] w-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-5 px-3 py-6 sm:px-6">
          {showEmpty ? (
            <Card className="border-dashed p-6 text-center">
              <div
                className="mx-auto grid h-12 w-12 place-items-center rounded-full text-white"
                style={{ background: "var(--gradient-brand)" }}
              >
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-3 text-lg font-semibold">Start a conversation</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Describe your issue in plain language — the AI will identify the right department.
              </p>
            </Card>
          ) : (
            <>
              {thread.messages.map((m, i) => (
                <div key={m.id}>
                  <ChatMessage message={m} />
                  {m.role === "assistant" && i === thread.messages.length - 1 && (
                    <SmartDepartmentCard />
                  )}
                </div>
              ))}
              {pending && <TypingIndicator />}
            </>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
      <ChatComposer
        onSubmit={send}
        disabled={pending}
        suggestions={showEmpty ? SUGGESTIONS : undefined}
      />
    </div>
  );
}

function SmartDepartmentCard() {
  return (
    <div className="ml-12 mt-3 max-w-md">
      <Card className="border-primary/20 bg-card p-4" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-start gap-3">
          <div
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white"
            style={{ background: "var(--gradient-brand)" }}
          >
            <Landmark className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Department identified
              </span>
              <span className="rounded-full bg-gov-green/10 px-2 py-0.5 text-[10px] font-semibold text-gov-green">
                96% confidence
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-foreground">Ministry of Power</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Government of India</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-gov-navy-deep">
                Confirm
              </button>
              <button className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted">
                Change department
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}