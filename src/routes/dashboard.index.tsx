import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatCard } from "@/components/dashboard/StatCard";
import { Users, UserCheck, UserX, Video, AlertTriangle } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { attendanceWeekly, monthlyTrend, departmentSplit, heatmapData, aiAlerts } from "@/data/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/")({ component: Overview });

const COLORS = ["oklch(0.78 0.18 195)", "oklch(0.7 0.22 305)", "oklch(0.74 0.17 155)", "oklch(0.82 0.17 80)", "oklch(0.65 0.23 25)"];
const chartTheme = {
  grid: "oklch(0.3 0.03 265 / 30%)",
  text: "oklch(0.68 0.03 260)",
  tooltip: { contentStyle: { background: "oklch(0.21 0.03 260)", border: "1px solid oklch(0.3 0.03 265)", borderRadius: 12 } },
};

function Overview() {
  return (
    <>
      <Topbar title="Dashboard Overview" subtitle="Real-time campus activity · all feeds online" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          <StatCard label="Total students" value="1,248" icon={Users} trend={{ value: 4.2, up: true }} accent="primary" />
          <StatCard label="Present today" value="1,142" icon={UserCheck} trend={{ value: 2.1, up: true }} accent="success" />
          <StatCard label="Absent today" value="106" icon={UserX} trend={{ value: 1.4, up: false }} accent="destructive" />
          <StatCard label="Active CCTV feeds" value="64 / 68" icon={Video} accent="accent" />
          <StatCard label="AI alerts (24h)" value="23" icon={AlertTriangle} trend={{ value: 12, up: false }} accent="warning" />
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Weekly Attendance</h3>
                <p className="text-xs text-muted-foreground">Present / absent / late by day</p>
              </div>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceWeekly}>
                  <CartesianGrid stroke={chartTheme.grid} strokeDasharray="3 3" />
                  <XAxis dataKey="day" stroke={chartTheme.text} fontSize={12} />
                  <YAxis stroke={chartTheme.text} fontSize={12} />
                  <Tooltip {...chartTheme.tooltip} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="present" stackId="a" fill={COLORS[0]} radius={[0,0,0,0]} />
                  <Bar dataKey="late" stackId="a" fill={COLORS[3]} />
                  <Bar dataKey="absent" stackId="a" fill={COLORS[4]} radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Department split</h3>
            <p className="text-xs text-muted-foreground">Active enrollments</p>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={departmentSplit} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                    {departmentSplit.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip {...chartTheme.tooltip} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {departmentSplit.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-muted-foreground truncate">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5 lg:col-span-2">
            <h3 className="font-semibold">Monthly attendance rate</h3>
            <p className="text-xs text-muted-foreground">12-month rolling</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={COLORS[0]} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={COLORS[0]} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={chartTheme.grid} strokeDasharray="3 3" />
                  <XAxis dataKey="m" stroke={chartTheme.text} fontSize={12} />
                  <YAxis stroke={chartTheme.text} fontSize={12} domain={[80, 100]} />
                  <Tooltip {...chartTheme.tooltip} />
                  <Area type="monotone" dataKey="rate" stroke={COLORS[0]} strokeWidth={2} fill="url(#g1)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Recent AI alerts</h3>
            <p className="text-xs text-muted-foreground">Live anomaly stream</p>
            <ul className="mt-4 space-y-3">
              {aiAlerts.map((a) => (
                <li key={a.id} className="flex items-start gap-3 text-sm">
                  <span className={cn("mt-1.5 size-2 rounded-full",
                    a.severity === "high" ? "bg-destructive" : a.severity === "medium" ? "bg-warning" : "bg-primary")} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{a.type}</div>
                    <div className="text-xs text-muted-foreground truncate">{a.room} · {a.student}</div>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono whitespace-nowrap">{a.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Heatmap */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Classroom engagement heatmap</h3>
          <p className="text-xs text-muted-foreground">Engagement % by day & hour</p>
          <div className="mt-4 overflow-x-auto">
            <div className="inline-grid gap-1" style={{ gridTemplateColumns: `auto repeat(9, minmax(40px, 1fr))` }}>
              <div />
              {Array.from({ length: 9 }, (_, h) => (
                <div key={h} className="text-[10px] text-muted-foreground text-center font-mono">{8 + h}:00</div>
              ))}
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
                <FragmentRow key={d} d={d} />
              ))}

            </div>
          </div>
        </div>

        {/* Engagement line */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Today's hourly engagement</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <LineChart data={(() => {
                // small inline data: derive
                return Array.from({ length: 9 }, (_, i) => ({
                  hour: `${8 + i}:00`,
                  attention: 60 + ((i * 7) % 30),
                  phoneUse: 8 + ((i * 5) % 15),
                }));
              })()}>
                <CartesianGrid stroke={chartTheme.grid} strokeDasharray="3 3" />
                <XAxis dataKey="hour" stroke={chartTheme.text} fontSize={12} />
                <YAxis stroke={chartTheme.text} fontSize={12} />
                <Tooltip {...chartTheme.tooltip} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="attention" stroke={COLORS[0]} strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="phoneUse" stroke={COLORS[4]} strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}

function FragmentRow({ d }: { d: string }) {
  return (
    <>
      <div className="text-xs text-muted-foreground pr-2 self-center">{d}</div>
      {heatmapData.filter((c) => c.day === d).map((c, i) => (
        <div key={`${d}-${i}`} className="h-8 rounded transition hover:scale-110"
          style={{ background: `color-mix(in oklab, oklch(0.78 0.18 195) ${c.value}%, oklch(0.21 0.03 260))` }}
          title={`${c.value}%`} />
      ))}
    </>
  );
}

