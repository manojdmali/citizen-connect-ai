import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  BookMarked,
  FileText,
  HelpCircle,
  Landmark,
  MessageSquarePlus,
  PencilLine,
  Scale,
  Search,
  Settings,
  Trash2,
  UserCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useThreads } from "@/hooks/use-threads";
import { cn } from "@/lib/utils";

const QUICK_LINKS = [
  { icon: FileText, label: "My Grievances", to: "/grievances" },
  { icon: PencilLine, label: "Lodge Grievances", to: "/lodge" },
  { icon: Search, label: "Track Grievance", to: "/track" },
  { icon: Scale, label: "Track Appeal", to: "/appeals" },
  { icon: Landmark, label: "Government Schemes", to: "/schemes" },
  { icon: BookMarked, label: "Saved Responses", to: "/saved" },
  { icon: Bell, label: "Notifications", to: "/notifications" },
  { icon: HelpCircle, label: "Help Center", to: "/help" },
  { icon: Settings, label: "Settings", to: "/settings" },
  { icon: UserCircle2, label: "My Profile", to: "/profile" },
] as const;

interface GovSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function GovSidebar({ onNavigate, className }: GovSidebarProps) {
  const navigate = useNavigate();
  const { threads, newThread, deleteThread } = useThreads();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleNew = () => {
    const t = newThread();
    onNavigate?.();
    navigate({ to: "/chat/$threadId", params: { threadId: t.id } });
  };

  return (
    <aside
      className={cn(
        "flex h-full w-72 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex items-center justify-between p-3 lg:hidden">
        <span className="text-sm font-semibold">Menu</span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onNavigate}
          aria-label="Close menu"
          className="min-h-11 min-w-11"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="p-3">
        <Button
          onClick={handleNew}
          className="w-full justify-start gap-2 bg-gov-navy text-primary-foreground hover:bg-gov-navy-deep"
        >
          <MessageSquarePlus className="h-4 w-4" />
          New conversation
        </Button>
      </div>

      <Separator />

      <ScrollArea className="flex-1 px-2 py-3">
        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Recent chats
        </div>
        {threads.length === 0 ? (
          <p className="px-2 py-4 text-xs text-muted-foreground">
            Your conversations will appear here.
          </p>
        ) : (
          <ul className="space-y-1">
            {threads.map((t) => {
              const active = pathname === `/chat/${t.id}`;
              return (
                <li key={t.id} className="group relative">
                  <Link
                    to="/chat/$threadId"
                    params={{ threadId: t.id }}
                    onClick={onNavigate}
                    className={cn(
                      "block truncate rounded-md px-3 py-2 pr-9 text-sm transition-colors",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                        : "hover:bg-sidebar-accent/60",
                    )}
                  >
                    {t.title || "Untitled"}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Delete ${t.title}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      deleteThread(t.id);
                      if (active) navigate({ to: "/" });
                    }}
                    className="absolute right-1 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100 focus:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <Separator className="my-3" />

        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Quick access
        </div>
        <ul className="space-y-0.5">
          {QUICK_LINKS.map((l) => {
            const active = pathname === l.to;
            return (
              <li key={l.label}>
                <Link
                  to={l.to}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/85 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  )}
                >
                  <l.icon className={cn("h-4 w-4", active ? "text-gov-navy" : "text-muted-foreground")} />
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-3 text-[11px] leading-relaxed text-muted-foreground">
        <div className="flex items-center gap-1.5 font-medium text-sidebar-foreground">
          <span className="inline-block h-2 w-2 rounded-full bg-gov-green" />
          Secure session
        </div>
        <p className="mt-0.5">Encrypted end-to-end · Data stays on this device.</p>
      </div>
    </aside>
  );
}