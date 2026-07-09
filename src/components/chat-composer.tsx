import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Mic,
  MicOff,
  Languages,
  Paperclip,
  RotateCw,
  SendHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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

const SPEECH_LANGUAGES: { code: string; label: string }[] = [
  { code: "en-IN", label: "English (India)" },
  { code: "en-US", label: "English (US)" },
  { code: "hi-IN", label: "हिन्दी" },
  { code: "bn-IN", label: "বাংলা" },
  { code: "ta-IN", label: "தமிழ்" },
  { code: "te-IN", label: "తెలుగు" },
  { code: "mr-IN", label: "मराठी" },
  { code: "gu-IN", label: "ગુજરાતી" },
  { code: "kn-IN", label: "ಕನ್ನಡ" },
  { code: "ml-IN", label: "മലയാളം" },
  { code: "pa-IN", label: "ਪੰਜਾਬੀ" },
  { code: "ur-IN", label: "اردو" },
];
const SPEECH_LANG_KEY = "sda:speech-lang";

const DEFAULT_ACCEPT = "image/*,application/pdf";
const ALLOWED_MIME_PREFIXES = ["image/"];
const ALLOWED_MIME_EXACT = ["application/pdf"];

type UploadStatus = "uploading" | "ready" | "error";

interface PendingAttachment extends ChatAttachment {
  status: UploadStatus;
  progress: number;
  error?: string;
  file?: File;
}

function fileKind(type: string): ChatAttachment["kind"] {
  if (type.startsWith("image/")) return "image";
  if (type === "application/pdf") return "pdf";
  return "file";
}

function validateFile(f: File, maxBytes: number, maxMB: number): string | null {
  const type = f.type || "";
  const okType =
    ALLOWED_MIME_PREFIXES.some((p) => type.startsWith(p)) ||
    ALLOWED_MIME_EXACT.includes(type);
  if (!okType) {
    return `Unsupported file type${type ? ` (${type})` : ""}. Only images and PDF are allowed.`;
  }
  if (f.size === 0) return "This file is empty and cannot be uploaded.";
  if (f.size > maxBytes) {
    const mb = (f.size / 1024 / 1024).toFixed(1);
    return `File is ${mb} MB — the ${maxMB} MB limit was exceeded.`;
  }
  return null;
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
  const [attachments, setAttachments] = useState<PendingAttachment[]>([]);
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<Map<string, number>>(new Map());
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [speechLang, setSpeechLang] = useState<string>("en-IN");
  const [speechSupported, setSpeechSupported] = useState(true);
  const [micPermission, setMicPermission] = useState<
    "unknown" | "prompt" | "granted" | "denied"
  >("unknown");
  const [showPermissionHelp, setShowPermissionHelp] = useState(false);
  const recognitionRef = useRef<any>(null);
  const baseTextRef = useRef<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    setSpeechSupported(Boolean(SR));
    const saved = window.localStorage.getItem(SPEECH_LANG_KEY);
    if (saved && SPEECH_LANGUAGES.some((l) => l.code === saved)) {
      setSpeechLang(saved);
    }
    // Query current mic permission if supported (Chromium/Edge/newer Safari).
    const perms = (navigator as any).permissions;
    if (perms?.query) {
      perms
        .query({ name: "microphone" as PermissionName })
        .then((status: any) => {
          setMicPermission(status.state);
          status.onchange = () => setMicPermission(status.state);
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SPEECH_LANG_KEY, speechLang);
    }
    // If recognition is active and language changes, restart with new lang.
    if (recognitionRef.current && listening) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speechLang]);

  const stopListening = () => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {}
    }
    setListening(false);
    setInterim("");
  };

  const startListening = () => {
    if (typeof window === "undefined") return;
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SR) {
      toast.error(
        "Voice input isn't supported in this browser. Try Chrome or Edge.",
      );
      return;
    }
    if (micPermission === "denied") {
      setShowPermissionHelp(true);
      toast.error(
        "Microphone is blocked. You can keep typing — see the panel above to re-enable it.",
      );
      return;
    }
    // Trigger a clear browser permission prompt first, so the user sees the
    // native dialog even before SpeechRecognition asks. If it resolves we
    // release the stream immediately — recognition manages its own capture.
    const askPermission = async () => {
      if (
        micPermission === "granted" ||
        !navigator?.mediaDevices?.getUserMedia
      ) {
        return true;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
        setMicPermission("granted");
        setShowPermissionHelp(false);
        return true;
      } catch (err: any) {
        const name = err?.name || "";
        if (name === "NotAllowedError" || name === "SecurityError") {
          setMicPermission("denied");
          setShowPermissionHelp(true);
          toast.error(
            "Microphone access was denied. You can still type your message.",
          );
        } else if (name === "NotFoundError" || name === "OverconstrainedError") {
          toast.error("No microphone was detected on this device.");
        } else {
          toast.error("Couldn't access the microphone. You can keep typing.");
        }
        return false;
      }
    };
    askPermission().then((ok) => {
      if (!ok) return;
      beginRecognition(SR);
    });
  };

  const beginRecognition = (SR: any) => {
    try {
      const rec = new SR();
      rec.lang = speechLang;
      rec.continuous = true;
      rec.interimResults = true;
      baseTextRef.current = value ? value.replace(/\s+$/, "") + " " : "";

      rec.onresult = (event: any) => {
        let finalText = "";
        let interimText = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const r = event.results[i];
          if (r.isFinal) finalText += r[0].transcript;
          else interimText += r[0].transcript;
        }
        if (finalText) {
          baseTextRef.current += finalText.replace(/\s+$/, "") + " ";
          setValue(baseTextRef.current);
          setInterim("");
        } else {
          setInterim(interimText);
          setValue(baseTextRef.current + interimText);
        }
      };
      rec.onerror = (e: any) => {
        const code = e?.error || "unknown";
        if (code === "not-allowed" || code === "service-not-allowed") {
          setMicPermission("denied");
          setShowPermissionHelp(true);
        }
        const map: Record<string, string> = {
          "not-allowed": "Microphone access was blocked. Enable it in your browser settings.",
          "service-not-allowed": "Microphone access was blocked.",
          "no-speech": "Didn't catch that — please try again.",
          "audio-capture": "No microphone was detected.",
          network: "Network issue during voice recognition.",
          aborted: "",
        };
        const msg = map[code] ?? `Voice input error: ${code}`;
        if (msg) toast.error(msg);
        setListening(false);
        setInterim("");
      };
      rec.onend = () => {
        setListening(false);
        setInterim("");
      };
      recognitionRef.current = rec;
      rec.start();
      setListening(true);
    } catch (err) {
      console.error(err);
      toast.error("Couldn't start voice input.");
      setListening(false);
    }
  };

  const toggleListening = () => {
    if (listening) stopListening();
    else startListening();
  };

  useEffect(() => {
    return () => {
      const rec = recognitionRef.current;
      if (rec) {
        try {
          rec.stop();
        } catch {}
      }
    };
  }, []);

  const currentLangLabel =
    SPEECH_LANGUAGES.find((l) => l.code === speechLang)?.label ?? speechLang;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearInterval(t));
      timersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const startUpload = (att: PendingAttachment) => {
    // Simulated progressive upload. Replace with real XHR/fetch when wiring
    // a backend — update progress/status/error the same way.
    const timer = window.setInterval(() => {
      setAttachments((prev) =>
        prev.map((a) => {
          if (a.id !== att.id || a.status !== "uploading") return a;
          const next = Math.min(100, a.progress + Math.random() * 18 + 6);
          if (next >= 100) {
            const existing = timersRef.current.get(a.id);
            if (existing) {
              window.clearInterval(existing);
              timersRef.current.delete(a.id);
            }
            return { ...a, progress: 100, status: "ready" };
          }
          return { ...a, progress: next };
        }),
      );
    }, 180);
    timersRef.current.set(att.id, timer);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || !files.length) return;
    const maxBytes = maxFileSizeMB * 1024 * 1024;
    const additions: PendingAttachment[] = [];
    Array.from(files).forEach((f) => {
      const error = validateFile(f, maxBytes, maxFileSizeMB);
      const id = makeId("att");
      if (error) {
        toast.error(`${f.name}: ${error}`);
        additions.push({
          id,
          name: f.name,
          type: f.type || "application/octet-stream",
          size: f.size,
          url: "",
          kind: fileKind(f.type),
          status: "error",
          progress: 0,
          error,
        });
        return;
      }
      additions.push({
        id,
        name: f.name,
        type: f.type || "application/octet-stream",
        size: f.size,
        url: URL.createObjectURL(f),
        kind: fileKind(f.type),
        status: "uploading",
        progress: 4,
        file: f,
      });
    });
    if (additions.length) {
      setAttachments((prev) => [...prev, ...additions]);
      additions.forEach((a) => {
        if (a.status === "uploading") startUpload(a);
      });
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  const retryAttachment = (id: string) => {
    setAttachments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        if (!a.file) return a;
        const maxBytes = maxFileSizeMB * 1024 * 1024;
        const err = validateFile(a.file, maxBytes, maxFileSizeMB);
        if (err) return { ...a, status: "error", progress: 0, error: err };
        const url = a.url || URL.createObjectURL(a.file);
        return { ...a, status: "uploading", progress: 4, error: undefined, url };
      }),
    );
    const target = attachments.find((a) => a.id === id);
    if (target)
      startUpload({ ...target, status: "uploading", progress: 4, error: undefined });
  };

  const removeAttachment = (id: string) => {
    const existing = timersRef.current.get(id);
    if (existing) {
      window.clearInterval(existing);
      timersRef.current.delete(id);
    }
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.url) URL.revokeObjectURL(target.url);
      return prev.filter((a) => a.id !== id);
    });
  };

  const hasUploading = attachments.some((a) => a.status === "uploading");
  const hasErrors = attachments.some((a) => a.status === "error");
  const readyAttachments = attachments.filter((a) => a.status === "ready");

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (disabled) return;
    if (hasUploading) {
      toast.error("Please wait for uploads to finish before sending.");
      return;
    }
    if (!trimmed && readyAttachments.length === 0) return;
    const clean: ChatAttachment[] = readyAttachments.map(
      ({ status: _s, progress: _p, error: _e, file: _f, ...rest }) => rest,
    );
    onSubmit(trimmed, clean.length ? clean : undefined);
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
        {showPermissionHelp && micPermission === "denied" && (
          <div
            role="alert"
            className="mb-2 flex items-start gap-2 rounded-md border border-amber-400/50 bg-amber-50 px-3 py-2 text-[11px] text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
          >
            <MicOff className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div className="flex-1">
              <div className="font-medium">Microphone is blocked</div>
              <div className="mt-0.5 leading-snug">
                Voice input is off, but you can keep chatting by typing below. To
                turn it on, click the{" "}
                <span aria-hidden>🔒</span> lock icon in your browser's address
                bar, allow <strong>Microphone</strong> for this site, then
                reload.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPermissionHelp(false)}
              aria-label="Dismiss microphone help"
              className="shrink-0 rounded p-0.5 text-amber-900/70 hover:bg-amber-100 hover:text-amber-900 dark:text-amber-100/70 dark:hover:bg-amber-900/40"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {attachments.map((a) => {
              const isError = a.status === "error";
              const isUploading = a.status === "uploading";
              return (
                <div
                  key={a.id}
                  className={
                    "group relative flex w-[240px] items-start gap-2 rounded-lg border bg-card p-1.5 pr-7 shadow-sm " +
                    (isError ? "border-destructive/60" : "border-border")
                  }
                >
                  {a.kind === "image" && a.url ? (
                    <img
                      src={a.url}
                      alt={a.name}
                      className={
                        "h-10 w-10 shrink-0 rounded-md object-cover " +
                        (isUploading ? "opacity-60" : "")
                      }
                    />
                  ) : (
                    <div
                      className={
                        "grid h-10 w-10 shrink-0 place-items-center rounded-md " +
                        (isError
                          ? "bg-destructive/10 text-destructive"
                          : "bg-muted text-muted-foreground")
                      }
                    >
                      {isError ? (
                        <AlertCircle className="h-5 w-5" />
                      ) : a.kind === "pdf" ? (
                        <FileText className="h-5 w-5" />
                      ) : (
                        <ImageIcon className="h-5 w-5" />
                      )}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <div className="max-w-[150px] truncate text-xs font-medium">
                        {a.name}
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {a.kind === "pdf"
                        ? "PDF"
                        : a.type.split("/")[1]?.toUpperCase() || "FILE"}{" "}
                      · {(a.size / 1024).toFixed(0)} KB
                    </div>
                    {isUploading && (
                      <div className="mt-1">
                        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-gov-navy transition-[width] duration-200 ease-out"
                            style={{ width: `${Math.round(a.progress)}%` }}
                          />
                        </div>
                        <div
                          className="mt-0.5 text-[10px] text-muted-foreground"
                          aria-live="polite"
                        >
                          Uploading {Math.round(a.progress)}%
                        </div>
                      </div>
                    )}
                    {a.status === "ready" && (
                      <div className="mt-0.5 text-[10px] font-medium text-gov-green">
                        Uploaded
                      </div>
                    )}
                    {isError && (
                      <div className="mt-0.5 flex items-start gap-1 text-[10px] text-destructive" role="alert">
                        <span className="line-clamp-2">{a.error}</span>
                      </div>
                    )}
                    {isError && a.file && (
                      <button
                        type="button"
                        onClick={() => retryAttachment(a.id)}
                        className="mt-1 inline-flex items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-foreground hover:bg-accent"
                      >
                        <RotateCw className="h-2.5 w-2.5" /> Retry
                      </button>
                    )}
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
              );
            })}
          </div>
        )}
        {hasErrors && (
          <div
            className="mb-2 flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/5 px-2.5 py-1.5 text-[11px] text-destructive"
            role="alert"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>
              Some attachments failed. Fix the highlighted files or remove them to
              continue.
            </span>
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
          <div className="flex shrink-0 items-center gap-0.5">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Voice input language: ${currentLangLabel}`}
                  title={`Language: ${currentLangLabel}`}
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                  <Languages className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-56 p-1">
                <div className="px-2 pb-1 pt-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Voice language
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {SPEECH_LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setSpeechLang(l.code)}
                      className={
                        "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-xs hover:bg-accent " +
                        (speechLang === l.code
                          ? "bg-accent font-medium text-foreground"
                          : "text-foreground/80")
                      }
                    >
                      <span>{l.label}</span>
                      <span className="text-[10px] text-muted-foreground">
                        {l.code}
                      </span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            <Button
              type="button"
              variant={listening ? "default" : "ghost"}
              size="icon"
              onClick={toggleListening}
              disabled={disabled || !speechSupported}
              aria-label={listening ? "Stop voice input" : "Start voice input"}
              aria-pressed={listening}
              title={
                !speechSupported
                  ? "Voice input not supported in this browser"
                  : micPermission === "denied"
                    ? "Microphone blocked — click for help"
                  : listening
                    ? `Listening (${currentLangLabel}) — click to stop`
                    : `Speak in ${currentLangLabel}`
              }
              className={
                "relative min-h-11 min-w-11 shrink-0 rounded-xl transition-colors " +
                (listening
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              {listening ? (
                <>
                  <span className="absolute inset-0 animate-ping rounded-xl bg-destructive/40" aria-hidden />
                  <MicOff className="relative h-5 w-5" />
                </>
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </Button>
          </div>
          <Button
            type="submit"
            size="icon"
            aria-label="Send message"
            disabled={
              disabled ||
              hasUploading ||
              (!value.trim() && readyAttachments.length === 0)
            }
            className="h-11 w-11 shrink-0 rounded-xl bg-gov-navy text-primary-foreground hover:bg-gov-navy-deep"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </div>
        <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
          <span aria-live="polite">
            {listening ? (
              <span className="inline-flex items-center gap-1 font-medium text-destructive">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-destructive" />
                Listening in {currentLangLabel}
                {interim ? " · " + interim : "…"}
              </span>
            ) : hasUploading ? (
              "Uploading attachments…"
            ) : (
              `Enter to send · Shift+Enter for a new line${
                allowAttachments ? " · Images & PDF up to " + maxFileSizeMB + "MB" : ""
              }`
            )}
          </span>
          <span>{value.length}/2000</span>
        </div>
      </form>
    </div>
  );
}