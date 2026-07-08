import { useNavigate } from "@tanstack/react-router";
import {
  FileText,
  Search,
  Scale,
  Landmark,
  HelpCircle,
  Phone,
  Mic,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { useThreads } from "@/hooks/use-threads";

interface Action {
  icon: LucideIcon;
  title: string;
  description: string;
  prompt: string;
  accent: string;
}

const ACTIONS: Action[] = [
  {
    icon: FileText,
    title: "Lodge Grievance",
    description: "File a new complaint with any ministry or department.",
    prompt: "I'd like to lodge a new grievance.",
    accent: "from-gov-navy/90 to-ai-indigo/90",
  },
  {
    icon: Search,
    title: "Track Complaint",
    description: "Check the status of a lodged grievance using your ID.",
    prompt: "I want to track a complaint.",
    accent: "from-ai-indigo/90 to-ai-purple/90",
  },
  {
    icon: Scale,
    title: "Track Appeal",
    description: "See progress on your grievance appeal.",
    prompt: "I want to check the status of my appeal.",
    accent: "from-ai-purple/90 to-gov-navy/90",
  },
  {
    icon: Landmark,
    title: "Government Schemes",
    description: "Discover schemes and benefits you are eligible for.",
    prompt: "Show me government schemes I may be eligible for.",
    accent: "from-gov-green/90 to-gov-navy/80",
  },
  {
    icon: HelpCircle,
    title: "FAQs",
    description: "Answers to common citizen questions.",
    prompt: "I have a general question.",
    accent: "from-gov-navy/85 to-gov-navy-deep",
  },
  {
    icon: Phone,
    title: "Contact Department",
    description: "Find the right helpline and email for your issue.",
    prompt: "How do I contact a department?",
    accent: "from-gov-saffron/95 to-gov-saffron/70",
  },
  {
    icon: Mic,
    title: "Voice Complaint",
    description: "Describe your issue by voice in your language.",
    prompt: "I want to file a complaint by voice.",
    accent: "from-ai-indigo/85 to-ai-purple/85",
  },
];

export function QuickActions() {
  const navigate = useNavigate();
  const { newThread, appendMessage } = useThreads();

  const start = (prompt: string) => {
    const t = newThread(prompt);
    appendMessage(t.id, { role: "user", content: prompt });
    navigate({ to: "/chat/$threadId", params: { threadId: t.id } });
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {ACTIONS.map((a) => (
        <Card
          key={a.title}
          role="button"
          tabIndex={0}
          onClick={() => start(a.prompt)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              start(a.prompt);
            }
          }}
          className="group relative cursor-pointer overflow-hidden border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div
            className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${a.accent} text-white shadow-md`}
          >
            <a.icon className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-foreground">{a.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Start →
          </span>
        </Card>
      ))}
    </div>
  );
}