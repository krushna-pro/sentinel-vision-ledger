import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { teachers } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Plus, Shield, BarChart3, Eye } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/teachers")({ component: Teachers });

const permIcon = { monitor: Eye, analytics: BarChart3, reports: Shield, admin: Shield } as const;

function Teachers() {
  return (
    <>
      <Topbar title="Teacher Management" subtitle={`${teachers.length} staff profiles`} />
      <div className="p-6">
        <div className="flex justify-end mb-4">
          <Button onClick={() => toast.success("Invite sent")} className="bg-gradient-to-r from-primary to-accent text-primary-foreground"><Plus className="size-4 mr-1.5" /> Invite teacher</Button>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {teachers.map((t) => (
            <div key={t.id} className="glass rounded-2xl p-5 hover:glow transition">
              <div className="flex items-start gap-3">
                <img src={t.avatar} className="size-12 rounded-full bg-muted" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.email}</div>
                  <div className="text-xs text-primary mt-0.5">{t.department}</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Assigned classrooms</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {t.assignedClassrooms.map((c) => (
                    <span key={c} className="text-xs glass rounded-md px-2 py-0.5">{c}</span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Permissions</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {t.permissions.map((p) => {
                    const I = permIcon[p];
                    return (
                      <span key={p} className="text-xs flex items-center gap-1 bg-primary/15 text-primary rounded-md px-2 py-0.5">
                        <I className="size-3" /> {p}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
