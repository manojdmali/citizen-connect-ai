import { createFileRoute } from "@tanstack/react-router";
import { Scale } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/appeals")({
  head: () => ({
    meta: [
      { title: "Track Appeal — NEXTGEN CPGRAMS" },
      { name: "description", content: "Track the status of appeals filed against grievance resolutions." },
    ],
  }),
  component: AppealsPage,
});

const APPEALS = [
  { id: "APL/2026/003321", grievance: "DOPT/E/2026/7710021", filedOn: "01 Jul 2026", stage: "Under review", tone: "bg-amber-100 text-amber-800 border-amber-200" },
  { id: "APL/2026/003104", grievance: "MOHUA/E/2026/8821004", filedOn: "20 Jun 2026", stage: "Officer assigned", tone: "bg-sky-100 text-sky-800 border-sky-200" },
  { id: "APL/2026/002210", grievance: "RAILW/E/2026/5511900", filedOn: "12 May 2026", stage: "Closed", tone: "bg-emerald-100 text-emerald-800 border-emerald-200" },
];

function AppealsPage() {
  return (
    <PageShell
      icon={Scale}
      eyebrow="Redressal"
      title="Track Appeal"
      description="Appeals let you request a re-examination of a grievance you disagreed with. Track their progress here."
    >
      <div className="rounded-xl border bg-card">
        <div className="border-b px-4 py-3 text-sm font-medium">Filed appeals</div>
        <ul className="divide-y">
          {APPEALS.map((a) => (
            <li key={a.id} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="font-mono text-sm">{a.id}</div>
                <div className="text-xs text-muted-foreground">Against {a.grievance} · Filed {a.filedOn}</div>
              </div>
              <Badge variant="outline" className={a.tone}>{a.stage}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}