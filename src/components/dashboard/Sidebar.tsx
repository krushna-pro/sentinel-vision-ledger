import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Video, ClipboardList, GraduationCap, Users,
  Link2, Brain, FileText, Settings, Shield, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/monitoring", label: "Live Monitoring", icon: Video },
  { to: "/dashboard/attendance", label: "Attendance", icon: ClipboardList },
  { to: "/dashboard/students", label: "Students", icon: GraduationCap },
  { to: "/dashboard/teachers", label: "Teachers", icon: Users },
  { to: "/dashboard/blockchain", label: "Blockchain", icon: Link2 },
  { to: "/dashboard/analytics", label: "AI Analytics", icon: Brain },
  { to: "/dashboard/reports", label: "Reports", icon: FileText },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string, exact?: boolean) => exact ? path === to : path === to || path.startsWith(to + "/");

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border/60 bg-sidebar h-screen sticky top-0">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-border/60">
        <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-accent grid place-items-center glow">
          <Shield className="size-4 text-primary-foreground" />
        </div>
        <div>
          <div className="font-display font-bold leading-none">ChainSight</div>
          <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">CONSOLE v2.4</div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {items.map((it) => {
          const active = isActive(it.to, it.exact);
          return (
            <Link
              key={it.to}
              to={it.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition group",
                active
                  ? "bg-gradient-to-r from-primary/15 to-accent/10 text-foreground border border-primary/30"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              )}
            >
              <it.icon className={cn("size-4", active && "text-primary")} />
              <span>{it.label}</span>
              {active && <span className="ml-auto size-1.5 rounded-full bg-primary animate-pulse" />}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border/60">
        <Link to="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground">
          <LogOut className="size-4" /> Sign out
        </Link>
      </div>
    </aside>
  );
}
