import { ShieldCheck, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage as ChatMessageType } from "@/lib/threads";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="mx-auto my-2 max-w-fit rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
        {message.content}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex w-full gap-3",
        isUser ? "flex-row-reverse" : "flex-row",
      )}
    >
      <div
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-full text-white shadow-sm",
        )}
        style={{
          background: isUser
            ? "linear-gradient(135deg, var(--gov-saffron), oklch(0.7 0.18 45))"
            : "var(--gradient-brand)",
        }}
        aria-hidden
      >
        {isUser ? <User className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
      </div>

      <div className={cn("flex min-w-0 max-w-[85%] flex-col", isUser ? "items-end" : "items-start")}>
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
          {isUser ? (
            "You"
          ) : (
            <>
              <span>NEXTGEN Assistant</span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-gov-green/10 px-1.5 py-0.5 text-[10px] font-semibold text-gov-green">
                <ShieldCheck className="h-2.5 w-2.5" />
                Verified
              </span>
            </>
          )}
        </div>
        <div
          className={cn(
            "whitespace-pre-wrap break-words rounded-2xl border px-4 py-3 text-sm leading-relaxed shadow-sm",
            isUser
              ? "rounded-tr-sm bg-user-bg border-user-border text-user-foreground"
              : "rounded-tl-sm bg-assistant-bg border-assistant-border text-assistant-foreground",
          )}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex w-full gap-3">
      <div
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white shadow-sm"
        style={{ background: "var(--gradient-brand)" }}
        aria-hidden
      >
        <ShieldCheck className="h-4 w-4" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-assistant-border bg-assistant-bg px-4 py-3">
        <span className="h-2 w-2 animate-bounce rounded-full bg-assistant-foreground/70 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-assistant-foreground/70 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-assistant-foreground/70" />
      </div>
    </div>
  );
}