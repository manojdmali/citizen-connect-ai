import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved Responses — NEXTGEN CPGRAMS" },
      { name: "description", content: "Assistant replies you have bookmarked for quick reference." },
    ],
  }),
  component: SavedPage,
});

const SAVED = [
  { title: "How to file an appeal on CPGRAMS", snippet: "Log in to CPGRAMS, open your grievance, and click 'File Appeal' within 30 days of the ATR.", when: "2 days ago" },
  { title: "Documents required for PM-JAY", snippet: "Aadhaar, ration card, mobile number, and family details are required at empanelled hospitals.", when: "1 week ago" },
  { title: "Escalation matrix — Ministry of Railways", snippet: "First level: Divisional Railway Manager. Second: Zonal GM. Third: Railway Board.", when: "3 weeks ago" },
];

function SavedPage() {
  return (
    <PageShell icon={BookMarked} eyebrow="Library" title="Saved Responses" description="Your bookmarked answers from the NEXTGEN Assistant.">
      <ul className="space-y-3">
        {SAVED.map((s) => (
          <li key={s.title} className="rounded-xl border bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold text-foreground">{s.title}</h3>
              <span className="shrink-0 text-xs text-muted-foreground">{s.when}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{s.snippet}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}