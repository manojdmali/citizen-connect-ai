import { Link } from "@tanstack/react-router";
import { Bell, Menu, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "bn", label: "বাংলা" },
  { code: "ur", label: "اردو" },
];

interface GovHeaderProps {
  onMenuClick?: () => void;
}

export function GovHeader({ onMenuClick }: GovHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 w-full text-primary-foreground shadow-md"
      style={{ background: "var(--gradient-header)" }}
    >
      <div className="flex h-16 items-center gap-3 px-3 sm:px-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="text-primary-foreground hover:bg-white/10 lg:hidden min-h-11 min-w-11"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link to="/" className="flex min-w-0 items-center gap-3">
          <div
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/95 text-gov-navy-deep font-bold shadow-inner"
            aria-hidden
          >
            <span className="text-[10px] leading-tight text-center">भारत<br/>GoI</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-semibold sm:text-base">
                NEXTGEN AI Citizen Assistant
              </span>
              <Badge className="hidden sm:inline-flex gap-1 border-white/30 bg-white/15 text-[10px] font-medium text-white hover:bg-white/20">
                <ShieldCheck className="h-3 w-3" /> Verified
              </Badge>
            </div>
            <span className="hidden truncate text-[11px] text-white/75 sm:block">
              Government of India · CPGRAMS 2.0
            </span>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Select defaultValue="en">
            <SelectTrigger
              aria-label="Select language"
              className="h-9 w-[110px] gap-1 border-white/25 bg-white/10 text-white hover:bg-white/20 focus:ring-white/40 [&>svg]:opacity-80"
            >
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent align="end">
              {LANGUAGES.map((l) => (
                <SelectItem key={l.code} value={l.code}>
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative text-primary-foreground hover:bg-white/10 min-h-11 min-w-11"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gov-saffron ring-2 ring-white/20" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Profile"
            className="text-primary-foreground hover:bg-white/10 min-h-11 min-w-11"
          >
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}