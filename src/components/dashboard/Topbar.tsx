import { Bell, Search, Sun } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  function toggleTheme() {
    document.documentElement.classList.toggle("light");
    toast.success("Theme switched");
  }
  return (
    <header className="h-16 flex items-center gap-4 px-6 border-b border-border/60 glass sticky top-0 z-30">
      <div className="flex-1 min-w-0">
        <h1 className="font-display text-lg font-semibold truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>
      <div className="hidden md:flex relative w-72">
        <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search students, classrooms, hashes…" className="pl-9 bg-card/60" />
      </div>
      <Button variant="ghost" size="icon" onClick={toggleTheme}><Sun className="size-4" /></Button>
      <Button variant="ghost" size="icon" className="relative" onClick={() => toast.info("3 new alerts")}>
        <Bell className="size-4" />
        <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive animate-pulse" />
      </Button>
      <div className="flex items-center gap-3 pl-3 border-l border-border/60">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="" className="size-8 rounded-full bg-muted" />
        <div className="hidden sm:block leading-tight">
          <div className="text-sm font-medium">Dr. A. Rao</div>
          <div className="text-[11px] text-muted-foreground">Administrator</div>
        </div>
      </div>
    </header>
  );
}
