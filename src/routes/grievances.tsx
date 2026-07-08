import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, PencilLine, Search } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/grievances")({
  head: () => ({
    meta: [
      { title: "My Grievances — NEXTGEN CPGRAMS" },
      { name: "description", content: "View all grievances you have lodged and their current status." },
    ],
  }),
  component: MyGrievancesPage,
});

const ITEMS = [
  { id: "HE(OE/E/2026/9131921", dept: "Higher Education", filedOn: "26 Jun 2026", status: "In Process" },
  { id: "MOHUA/E/2026/8821004", dept: "Housing & Urban Affairs", filedOn: "14 Jun 2026", status: "Resolved" },
  { id: "DOPT/E/2026/7710021", dept: "Personnel & Training", filedOn: "02 Jun 2026", status: "Appealed" },
  { id: "RAILW/E/2026/7412088", dept: "Ministry of Railways", filedOn: "22 May 2026", status: "Open" },
];

function statusTone(s: string) {
  if (s === "Resolved") return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (s === "In Process") return "bg-amber-100 text-amber-800 border-amber-200";
  if (s === "Appealed") return "bg-purple-100 text-purple-800 border-purple-200";
  return "bg-sky-100 text-sky-800 border-sky-200";
}

function MyGrievancesPage() {
  return (
    <PageShell
      icon={FileText}
      eyebrow="Citizen Dashboard"
      title="My Grievances"
      description="All grievances you have lodged with the Government of India, in one place."
      actions={
        <>
          <Button asChild variant="outline">
            <Link to="/track"><Search className="mr-1.5 h-4 w-4" /> Track</Link>
          </Button>
          <Button asChild className="bg-gov-navy hover:bg-gov-navy-deep">
            <Link to="/lodge"><PencilLine className="mr-1.5 h-4 w-4" /> Lodge new</Link>
          </Button>
        </>
      }
    >
      <div className="rounded-xl border bg-card">
        <div className="border-b px-4 py-3 text-sm font-medium">Recent grievances</div>
        <ul className="divide-y">
          {ITEMS.map((g) => (
            <li key={g.id} className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="truncate font-mono text-sm text-foreground">{g.id}</div>
                <div className="text-xs text-muted-foreground">{g.dept} · Filed {g.filedOn}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={statusTone(g.status)}>{g.status}</Badge>
                <Button asChild size="sm" variant="ghost">
                  <Link to="/track">View</Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}