import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle, Mail, Phone } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help Center — NEXTGEN CPGRAMS" },
      { name: "description", content: "Guides, FAQs and support channels for the NEXTGEN Assistant." },
    ],
  }),
  component: HelpPage,
});

const FAQS = [
  { q: "How long does grievance redressal take?", a: "Most grievances are addressed within 30 days. Complex issues may take longer, with periodic status updates." },
  { q: "Can I file a grievance in my local language?", a: "Yes. NEXTGEN Assistant supports 22 official Indian languages including Hindi, Tamil, Bengali and Marathi." },
  { q: "What happens after I file an appeal?", a: "Your appeal is reviewed by a senior officer independent of the original resolution. You receive updates at each stage." },
  { q: "Is my data secure?", a: "All sessions are end-to-end encrypted and comply with Government of India data protection standards." },
];

function HelpPage() {
  return (
    <PageShell icon={HelpCircle} eyebrow="Support" title="Help Center" description="Answers to common questions and direct ways to reach us.">
      <div className="grid gap-3 md:grid-cols-2">
        <a href="tel:1800111000" className="flex items-center gap-3 rounded-xl border bg-card p-4 hover:bg-accent">
          <Phone className="h-5 w-5 text-gov-navy" />
          <div>
            <div className="text-sm font-medium">Toll-free helpline</div>
            <div className="text-xs text-muted-foreground">1800-11-1000 · 8am to 8pm</div>
          </div>
        </a>
        <a href="mailto:support@cpgrams.gov.in" className="flex items-center gap-3 rounded-xl border bg-card p-4 hover:bg-accent">
          <Mail className="h-5 w-5 text-gov-navy" />
          <div>
            <div className="text-sm font-medium">Email support</div>
            <div className="text-xs text-muted-foreground">support@cpgrams.gov.in</div>
          </div>
        </a>
      </div>
      <div className="rounded-xl border bg-card">
        <div className="border-b px-4 py-3 text-sm font-medium">Frequently asked questions</div>
        <ul className="divide-y">
          {FAQS.map((f) => (
            <li key={f.q} className="p-4">
              <h3 className="font-medium text-foreground">{f.q}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}