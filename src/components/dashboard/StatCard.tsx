import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

export function StatCard({
  label, value, icon: Icon, trend, accent = "primary",
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; up?: boolean };
  accent?: "primary" | "accent" | "success" | "warning" | "destructive";
}) {
  const accentClass = {
    primary: "from-primary/25 to-primary/5 text-primary",
    accent: "from-accent/25 to-accent/5 text-accent",
    success: "from-success/25 to-success/5 text-success",
    warning: "from-warning/25 to-warning/5 text-warning",
    destructive: "from-destructive/25 to-destructive/5 text-destructive",
  }[accent];

  return (
    <div className="glass rounded-2xl p-5 hover:-translate-y-0.5 transition group">
      <div className="flex items-center justify-between">
        <div className={cn("size-10 rounded-xl grid place-items-center bg-gradient-to-br", accentClass)}>
          <Icon className="size-5" />
        </div>
        {trend && (
          <span className={cn("flex items-center gap-1 text-xs font-medium", trend.up ? "text-success" : "text-destructive")}>
            {trend.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
            {trend.value}%
          </span>
        )}
      </div>
      <div className="mt-4 text-3xl font-display font-bold tabular-nums">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
