import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  HelpCircle,
  LayoutGrid,
  LogIn,
  Mail,
  Menu,
  PencilLine,
  Phone,
  Repeat2,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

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

type NavChild = { label: string; to: string; description?: string };
type NavItem = { label: string; to?: string; children?: NavChild[] };

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "Grievance",
    children: [
      { label: "Lodge Grievance", to: "/lodge", description: "File a new complaint" },
      { label: "My Grievances", to: "/grievances", description: "All complaints you've filed" },
      { label: "Track Grievance", to: "/track", description: "See status & timeline" },
    ],
  },
  {
    label: "Appeal",
    children: [
      { label: "Track Appeal", to: "/appeals", description: "Hearing dates and orders" },
    ],
  },
  {
    label: "Discover",
    children: [
      { label: "Government Schemes", to: "/schemes", description: "Curated schemes across ministries" },
      { label: "Saved Responses", to: "/saved", description: "Your bookmarked answers" },
      { label: "Notifications", to: "/notifications", description: "Updates on your cases" },
    ],
  },
  {
    label: "Support",
    children: [
      { label: "Help Center", to: "/help", description: "FAQs and contact channels" },
      { label: "Settings", to: "/settings", description: "Account and preferences" },
    ],
  },
  { label: "About", to: "/help" },
];

const TOP_TABS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid, to: "/" as const },
  { key: "lodge", label: "Lodge Grievance", icon: PencilLine, to: "/lodge" as const },
  { key: "track", label: "Track Grievance", icon: Search, to: "/track" as const },
  { key: "appeal", label: "Track Appeal", icon: Repeat2, to: "/appeals" as const },
];

interface GovHeaderProps {
  onMenuClick?: () => void;
}

export function GovHeader({ onMenuClick }: GovHeaderProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to?: string) => {
    if (!to) return false;
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(to + "/");
  };

  return (
    <header className="sticky top-0 z-40 w-full text-primary-foreground shadow-md">
      {/* Utility strip */}
      <div
        className="hidden border-b border-white/10 text-[12px] text-white/85 md:block"
        style={{ background: "oklch(0.24 0.1 265)" }}
      >
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-end gap-6 px-4">
          <a href="tel:18001110000" className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="h-3.5 w-3.5" /> 1800-11-1000
          </a>
          <a href="mailto:support@cpgrams.gov.in" className="inline-flex items-center gap-1.5 hover:text-white">
            <Mail className="h-3.5 w-3.5" /> support@cpgrams.gov.in
          </a>
          <Link to="/auth" className="inline-flex items-center gap-1.5 hover:text-white">
            <LogIn className="h-3.5 w-3.5" /> Sign in with DigiLocker
          </Link>
        </div>
      </div>

      {/* Main bar */}
      <div style={{ background: "var(--gradient-header)" }} className="relative">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:px-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="text-primary-foreground hover:bg-white/10 lg:hidden min-h-11 min-w-11"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link to="/" className="flex min-w-0 shrink-0 items-center gap-3">
          <div
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/95 text-gov-navy-deep font-bold shadow-inner"
            aria-hidden
          >
            <span className="text-[10px] leading-tight text-center">भारत<br/>GoI</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-semibold sm:text-base">
                NEXTGEN <span className="text-gov-saffron">CPGRAMS</span>
              </span>
              <Badge className="hidden sm:inline-flex gap-1 border-white/30 bg-white/15 text-[10px] font-medium text-white hover:bg-white/20">
                <ShieldCheck className="h-3 w-3" /> Verified
              </Badge>
            </div>
            <span className="hidden truncate text-[11px] text-white/75 sm:block">
              Department of Administrative Reforms &amp; Public Grievances
            </span>
          </div>
        </Link>

        {/* Pill nav — desktop */}
        <nav
          aria-label="Primary"
          className="mx-auto hidden items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2 py-1 shadow-inner backdrop-blur lg:flex"
        >
          {NAV.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-white/90 outline-none transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white/40",
                    item.children.some((c) => isActive(c.to)) && "bg-white/15 text-white",
                  )}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={12} className="w-64">
                  <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {item.children.map((c) => (
                    <DropdownMenuItem key={c.to} asChild>
                      <Link to={c.to} className="flex flex-col items-start gap-0.5 py-2">
                        <span className="text-sm font-medium">{c.label}</span>
                        {c.description && (
                          <span className="text-[11px] text-muted-foreground">{c.description}</span>
                        )}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.label}
                to={item.to!}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/15",
                  isActive(item.to) && "bg-white/15 text-white",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right cluster */}
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Select defaultValue="en">
            <SelectTrigger
              aria-label="Select language"
              className="hidden h-9 w-[110px] gap-1 border-white/25 bg-white/10 text-white hover:bg-white/20 focus:ring-white/40 [&>svg]:opacity-80 md:flex"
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
            asChild
          >
            <Link to="/notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gov-saffron ring-2 ring-white/20" />
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="Profile menu"
                className="ml-1 hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 px-2 py-1 text-sm text-white hover:bg-white/20 sm:inline-flex"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
                  <User className="h-3.5 w-3.5" />
                </span>
                <span className="max-w-[120px] truncate pr-1 font-medium">Manoj Mali</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10} className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link to="/profile">My Profile</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link to="/grievances">My Grievances</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link to="/settings">Settings</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link to="/help"><HelpCircle className="mr-2 h-4 w-4" />Help Center</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link to="/auth">Logout</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            asChild
            className="ml-1 hidden rounded-full bg-gov-saffron px-4 text-white shadow-md hover:brightness-110 md:inline-flex"
          >
            <Link to="/lodge">
              <PencilLine className="mr-1.5 h-4 w-4" /> Lodge Grievance
            </Link>
          </Button>
        </div>
      </div>
      </div>

      {/* Secondary tab bar */}
      <div className="border-b border-border/70 bg-white">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-1.5 sm:px-6">
          {TOP_TABS.map((t) => {
            const active = isActive(t.to);
            return (
              <Link
                key={t.key}
                to={t.to}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                {active && (
                  <span className="ml-1 hidden h-[3px] w-6 rounded-full bg-primary sm:inline-block" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}