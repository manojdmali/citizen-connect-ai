import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { FileText, Image as ImageIcon, Mic, Paperclip, SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { makeId, type ChatAttachment } from "@/lib/threads";
import { toast } from "sonner";

interface ChatComposerProps {
  onSubmit: (text: string, attachments?: ChatAttachment[]) => void;
  disabled?: boolean;
  suggestions?: string[];
  allowAttachments?: boolean;
  acceptTypes?: string; // input accept attr
  maxFileSizeMB?: number;
}

const DEFAULT_ACCEPT = "image/*,application/pdf";

function fileKind(type: string): ChatAttachment["kind"] {
  if (type.startsWith("image/")) return "image";
  if (type === "application/pdf") return "pdf";
  return "file";
}

export function ChatComposer({
  onSubmit,
  disabled,
  suggestions,
  allowAttachments = true,
  acceptTypes = DEFAULT_ACCEPT,
  maxFileSizeMB = 10,
}: ChatComposerProps) {
  const [value, setValue] = useState("");
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const handleFiles = (files: FileList | null) => {
    if (!files || !files.length) return;
    const maxBytes = maxFileSizeMB * 1024 * 1024;
    const next: ChatAttachment[] = [];
    Array.from(files).forEach((f) => {
      if (f.size > maxBytes) {
        toast.error(`${f.name} is larger than ${maxFileSizeMB}MB`);
        return;
      }
      next.push({
        id: makeId("att"),
        name: f.name,
        type: f.type || "application/octet-stream",
        size: f.size,
        url: URL.createObjectURL(f),
        kind: fileKind(f.type),
      });
    });
    if (next.length) setAttachments((prev) => [...prev, ...next]);
    if (fileRef.current) fileRef.current.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((a) => a.id !== id);
    });
  };

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (disabled) return;
    if (!trimmed && attachments.length === 0) return;
    onSubmit(trimmed, attachments.length ? attachments : undefined);
    setValue("");
    setAttachments([]);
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
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {attachments.map((a) => (
              <div
                key={a.id}
                className="group relative flex items-center gap-2 rounded-lg border border-border bg-card p-1.5 pr-7 shadow-sm"
              >
                {a.kind === "image" ? (
                  <img
                    src={a.url}
                    alt={a.name}
                    className="h-10 w-10 rounded-md object-cover"
                  />
                ) : (
                  <div className="grid h-10 w-10 place-items-center rounded-md bg-muted text-muted-foreground">
                    {a.kind === "pdf" ? <FileText className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="max-w-[160px] truncate text-xs font-medium">{a.name}</div>
                  <div className="text-[10px] text-muted-foreground">
                    {a.kind === "pdf" ? "PDF" : a.type.split("/")[1]?.toUpperCase() || "FILE"} ·{" "}
                    {(a.size / 1024).toFixed(0)} KB
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeAttachment(a.id)}
                  aria-label={`Remove ${a.name}`}
                  className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-background/80 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="flex items-end gap-2 rounded-2xl border border-input bg-card p-2 shadow-sm focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-ring/30">
          {allowAttachments && (
            <>
              <input
                ref={fileRef}
                type="file"
                accept={acceptTypes}
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Attach image or PDF"
                onClick={() => fileRef.current?.click()}
                disabled={disabled}
                className="shrink-0 text-muted-foreground min-h-11 min-w-11"
              >
                <Paperclip className="h-5 w-5" />
              </Button>
            </>
          )}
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
            disabled={disabled || (!value.trim() && attachments.length === 0)}
            className="h-11 w-11 shrink-0 rounded-xl bg-gov-navy text-primary-foreground hover:bg-gov-navy-deep"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
          <span>
            Enter to send · Shift+Enter for a new line
            {allowAttachments && " · Attach images or PDF"}
          </span>
          <span>{value.length}/2000</span>
        </div>
      </form>
    </div>
  );
}