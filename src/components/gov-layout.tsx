import { useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { GovHeader } from "./gov-header";
import { GovSidebar } from "./gov-sidebar";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export function GovLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Auth page renders full-bleed without the app shell.
  if (pathname === "/auth") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground">
      <GovHeader onMenuClick={() => setMobileOpen(true)} />
      <div className="flex flex-1 min-h-0">
        <div className="hidden lg:block">
          <GovSidebar className="h-[calc(100dvh-4rem)] sticky top-16" />
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <GovSidebar onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}