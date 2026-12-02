import {
  Activity,
  CircleHelp,
  FileCheck2,
  GitFork,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Live Monitor", to: "/", icon: Activity },
  { label: "Ring Explorer", to: "/ring-explorer", icon: GitFork },
  { label: "Why Flagged", to: "/why-flagged", icon: ShieldAlert },
  { label: "Case File & Report", to: "/case-file", icon: FileCheck2 },
  { label: "About TR@CE", to: "/about", icon: CircleHelp },
] as const;

const PAGE_TITLES: Record<string, string> = {
  "/": "Live Monitor",
  "/ring-explorer": "Ring Explorer",
  "/why-flagged": "Why Flagged",
  "/case-file": "Case File & Report",
  "/about": "About TR@CE",
};

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (router) => router.location.pathname });
  const title = PAGE_TITLES[pathname] ?? "Live Monitor";

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside
        className={cn(
          "sticky top-0 flex h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 max-md:w-[72px]",
          collapsed ? "w-[76px]" : "w-[250px]",
        )}
      >
        <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-5 max-md:justify-center max-md:px-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Workflow className="size-[19px]" strokeWidth={2.2} />
          </div>
          {!collapsed && (
            <div className="min-w-0 max-md:hidden">
              <p className="text-[15px] font-bold leading-none tracking-[0.04em]">TR@CE</p>
              <p className="mt-1.5 text-[9px] font-medium leading-none text-sidebar-foreground/55">
                REGULATORY INTELLIGENCE
              </p>
            </div>
          )}
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6" aria-label="Main navigation">
          <p className={cn("mb-3 px-3 text-[10px] font-semibold uppercase text-sidebar-foreground/45", collapsed && "sr-only")}>
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Button
                key={item.to}
                asChild
                variant="ghost"
                className={cn(
                  "h-10 w-full justify-start gap-3 rounded-md px-3 text-[13px] font-medium text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground max-md:justify-center max-md:px-0",
                  active && "bg-sidebar-accent text-sidebar-primary hover:bg-sidebar-accent hover:text-sidebar-primary",
                  collapsed && "justify-center px-0",
                )}
              >
                <Link to={item.to} aria-label={collapsed ? item.label : undefined} title={collapsed ? item.label : undefined}>
                  <item.icon className="size-[17px] shrink-0" strokeWidth={1.8} />
                  {!collapsed && <span className="truncate max-md:hidden">{item.label}</span>}
                </Link>
              </Button>
            );
          })}
        </nav>

        <div className={cn("mx-3 mb-4 rounded-md border border-sidebar-border bg-sidebar-accent/70 px-3 py-3", collapsed && "mx-2 px-2")}>
          <div className="flex items-center gap-2">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {!collapsed && <span className="text-[11px] font-medium max-md:hidden">Screening active</span>}
          </div>
          {!collapsed && <p className="mt-2 text-[10px] text-sidebar-foreground/50 max-md:hidden">All rails connected · PKT</p>}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[76px] shrink-0 items-center justify-between border-b border-border bg-panel/95 px-5 backdrop-blur-md md:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="size-9 shrink-0 text-muted-foreground"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed((current) => !current)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold uppercase text-muted-foreground">Transaction intelligence</p>
              <h1 className="truncate text-[17px] font-semibold text-foreground">{title}</h1>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 pl-3">
            <span className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              <span className="size-1.5 rounded-full bg-success" />
              Pakistan · PKR
            </span>
            <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-secondary-foreground" aria-label="Analyst profile">
              SA
            </div>
          </div>
        </header>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1480px]">{children}</div>
        </main>
      </div>
    </div>
  );
}