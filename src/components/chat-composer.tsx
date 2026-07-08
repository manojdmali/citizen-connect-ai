import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Mic, Paperclip, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ChatComposerProps {
  onSubmit: (text: string) => void;
  disabled?: boolean;
  suggestions?: string[];
}

export function ChatComposer({ onSubmit, disabled, suggestions }: ChatComposerProps) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
    setValue("");
    requestAnimationFrame(() => ref.current?.focus());
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="sticky bottom-0 border-t border-border/70 bg-background/95 px-3 py-3 backdrop-blur sm:px-6">
      {suggestions && suggestions.length > 0 && (
        <div className="mx-auto mb-2 flex max-w-3xl flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSubmit(s)}
              disabled={disabled}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground/80 shadow-sm transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="mx-auto max-w-3xl">
        <div className="flex items-end gap-2 rounded-2xl border border-input bg-card p-2 shadow-sm focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-ring/30">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Attach file"
            className="shrink-0 text-muted-foreground min-h-11 min-w-11"
          >
            <Paperclip className="h-5 w-5" />
          </Button>
          <Textarea
            ref={ref}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Describe your issue or ask a question…"
            maxLength={2000}
            rows={1}
            className="min-h-[44px] flex-1 resize-none border-0 bg-transparent p-2 text-sm shadow-none focus-visible:ring-0"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Voice input"
            className="shrink-0 text-muted-foreground min-h-11 min-w-11"
          >
            <Mic className="h-5 w-5" />
          </Button>
          <Button
            type="submit"
            size="icon"
            aria-label="Send message"
            disabled={disabled || !value.trim()}
            className="h-11 w-11 shrink-0 rounded-xl bg-gov-navy text-primary-foreground hover:bg-gov-navy-deep"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
          <span>Enter to send · Shift+Enter for a new line</span>
          <span>{value.length}/2000</span>
        </div>
      </form>
    </div>
  );
}