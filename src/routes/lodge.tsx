import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PencilLine, Send } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/lodge")({
  head: () => ({
    meta: [
      { title: "Lodge a Grievance — NEXTGEN CPGRAMS" },
      { name: "description", content: "File a new grievance with the Government of India in minutes." },
    ],
  }),
  component: LodgePage,
});

const DEPTS = [
  "Higher Education",
  "Housing & Urban Affairs",
  "Personnel & Training",
  "Ministry of Railways",
  "Health & Family Welfare",
  "Rural Development",
];

function LodgePage() {
  const navigate = useNavigate();
  const [dept, setDept] = useState(DEPTS[0]);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  return (
    <PageShell
      icon={PencilLine}
      eyebrow="File a complaint"
      title="Lodge a Grievance"
      description="Provide a clear subject and description. Your grievance is routed automatically to the right department."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const id = `NGCP/E/2026/${Math.floor(1000000 + Math.random() * 9000000)}`;
          toast.success(`Grievance lodged. Reference: ${id}`);
          navigate({ to: "/grievances" });
        }}
        className="grid gap-6 rounded-xl border bg-card p-5"
      >
        <div className="grid gap-2">
          <label className="text-sm font-medium">Department</label>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm"
          >
            {DEPTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Subject</label>
          <Input value={subject} onChange={(e) => setSubject(e.target.value)} required placeholder="Brief title of your grievance" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Description</label>
          <Textarea value={details} onChange={(e) => setDetails(e.target.value)} required rows={7} placeholder="Explain your grievance in detail. Include dates, locations and reference numbers where possible." />
        </div>
        <div className="flex justify-end">
          <Button type="submit" className="bg-gov-navy hover:bg-gov-navy-deep">
            <Send className="mr-1.5 h-4 w-4" /> Submit grievance
          </Button>
        </div>
      </form>
    </PageShell>
  );
}