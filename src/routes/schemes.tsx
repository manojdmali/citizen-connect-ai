import { createFileRoute } from "@tanstack/react-router";
import { Landmark } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Government Schemes — NEXTGEN CPGRAMS" },
      { name: "description", content: "Discover Government of India schemes you may be eligible for." },
    ],
  }),
  component: SchemesPage,
});

const SCHEMES = [
  { name: "PM Kisan Samman Nidhi", ministry: "Agriculture & Farmers Welfare", tag: "Income support" },
  { name: "Ayushman Bharat PM-JAY", ministry: "Health & Family Welfare", tag: "Health cover" },
  { name: "PM Awas Yojana (Urban)", ministry: "Housing & Urban Affairs", tag: "Housing" },
  { name: "Skill India Digital", ministry: "Skill Development", tag: "Training" },
  { name: "Ujjwala Yojana", ministry: "Petroleum & Natural Gas", tag: "LPG" },
  { name: "Startup India Seed Fund", ministry: "DPIIT", tag: "Enterprise" },
];

function SchemesPage() {
  return (
    <PageShell
      icon={Landmark}
      eyebrow="Explore"
      title="Government Schemes"
      description="Curated schemes across ministries. Ask the assistant if you qualify."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCHEMES.map((s) => (
          <div key={s.name} className="rounded-xl border bg-card p-4">
            <Badge variant="outline" className="mb-2 bg-gov-navy/5 text-gov-navy border-gov-navy/20">{s.tag}</Badge>
            <div className="font-semibold text-foreground">{s.name}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">{s.ministry}</div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}