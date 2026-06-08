import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { attendanceRecords } from "@/data/mockData";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, FileDown, Search } from "lucide-react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { attendanceWeekly } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/attendance")({ component: Attendance });

const PAGE = 10;

function Attendance() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => attendanceRecords.filter((r) =>
    [r.studentName, r.className, r.date, r.txHash].some((s) => s.toLowerCase().includes(q.toLowerCase()))
  ), [q]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const slice = filtered.slice((page - 1) * PAGE, page * PAGE);

  return (
    <>
      <Topbar title="Attendance Records" subtitle="All entries are blockchain-anchored" />
      <div className="p-6 space-y-6">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Weekly trend</h3>
          <div className="mt-3 h-48">
            <ResponsiveContainer>
              <LineChart data={attendanceWeekly}>
                <CartesianGrid stroke="oklch(0.3 0.03 265 / 30%)" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="oklch(0.68 0.03 260)" fontSize={12} />
                <YAxis stroke="oklch(0.68 0.03 260)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.21 0.03 260)", border: "1px solid oklch(0.3 0.03 265)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="present" stroke="oklch(0.78 0.18 195)" strokeWidth={2.5} />
                <Line type="monotone" dataKey="absent" stroke="oklch(0.65 0.23 25)" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by student, class, date, hash…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} className="pl-9" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => toast.success("CSV exported")}><FileDown className="size-4 mr-1.5" /> Export CSV</Button>
              <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground" onClick={() => toast.success("PDF generated")}><Download className="size-4 mr-1.5" /> PDF</Button>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border/60">
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Student</th>
                  <th className="py-3 pr-4">Class</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Confidence</th>
                  <th className="py-3 pr-4">Tx hash</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((r) => (
                  <tr key={r.id} className="border-b border-border/40 hover:bg-secondary/30 transition">
                    <td className="py-3 pr-4 font-mono text-xs">{r.date}</td>
                    <td className="py-3 pr-4">{r.studentName}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{r.className}</td>
                    <td className="py-3 pr-4">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-medium",
                        r.status === "Present" ? "bg-success/15 text-success" :
                        r.status === "Late" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive")}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs font-mono">{r.confidence}%</td>
                    <td className="py-3 pr-4 text-xs font-mono text-primary truncate max-w-[180px]">{r.txHash}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <div>Showing {(page - 1) * PAGE + 1}–{Math.min(page * PAGE, filtered.length)} of {filtered.length}</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
              <span className="font-mono">{page} / {pages}</span>
              <Button variant="outline" size="sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
