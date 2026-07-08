import { createFileRoute } from "@tanstack/react-router";
import { Bell, CheckCircle2, Clock, MessageSquare } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — NEXTGEN CPGRAMS" },
      { name: "description", content: "Updates on your grievances, appeals and schemes." },
    ],
  }),
  component: NotificationsPage,
});

const NOTES = [
  { icon: CheckCircle2, tone: "text-emerald-600", title: "Grievance resolved", body: "MOHUA/E/2026/8821004 has been marked resolved. Rate your experience.", when: "2h ago" },
  { icon: Clock, tone: "text-amber-600", title: "Action taken report due", body: "HE(OE/E/2026/9131921 is awaiting an ATR from the assigned officer.", when: "Yesterday" },
  { icon: MessageSquare, tone: "text-sky-600", title: "Officer remark added", body: "New remark on DOPT/E/2026/7710021. Tap to view.", when: "3 days ago" },
];

function NotificationsPage() {
  return (
    <PageShell icon={Bell} eyebrow="Inbox" title="Notifications" description="You are up to date. New alerts appear here as they happen.">
      <ul className="divide-y rounded-xl border bg-card">
        {NOTES.map((n) => (
          <li key={n.title} className="flex items-start gap-3 p-4">
            <n.icon className={`mt-0.5 h-5 w-5 shrink-0 ${n.tone}`} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-medium text-foreground">{n.title}</h3>
                <span className="shrink-0 text-xs text-muted-foreground">{n.when}</span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}