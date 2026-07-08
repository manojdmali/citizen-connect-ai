import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — NEXTGEN CPGRAMS" },
      { name: "description", content: "Manage your profile, language and notification preferences." },
    ],
  }),
  component: SettingsPage,
});

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-b px-4 py-4 md:flex-row md:items-center md:justify-between">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="md:w-72">{children}</div>
    </div>
  );
}

function Toggle({ initial = false }: { initial?: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      type="button"
      onClick={() => setOn(!on)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? "bg-gov-navy" : "bg-muted"}`}
      aria-pressed={on}
    >
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}

function SettingsPage() {
  return (
    <PageShell icon={SettingsIcon} eyebrow="Account" title="Settings" description="Update your details and control how NEXTGEN Assistant works for you.">
      <div className="rounded-xl border bg-card">
        <div className="border-b px-4 py-3 text-sm font-medium">Profile</div>
        <Row label="Full name"><Input defaultValue="Anjali Sharma" /></Row>
        <Row label="Email"><Input type="email" defaultValue="anjali.sharma@example.in" /></Row>
        <Row label="Mobile"><Input defaultValue="+91 98765 43210" /></Row>
      </div>

      <div className="rounded-xl border bg-card">
        <div className="border-b px-4 py-3 text-sm font-medium">Preferences</div>
        <Row label="Preferred language">
          <select className="h-10 w-full rounded-md border bg-background px-3 text-sm">
            <option>English</option><option>हिन्दी</option><option>தமிழ்</option><option>বাংলা</option><option>मराठी</option>
          </select>
        </Row>
        <Row label="Email notifications"><Toggle initial /></Row>
        <Row label="SMS notifications"><Toggle /></Row>
        <Row label="Dark mode (system)"><Toggle /></Row>
      </div>
    </PageShell>
  );
}