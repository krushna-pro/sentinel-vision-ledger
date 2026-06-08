import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatCard } from "@/components/dashboard/StatCard";
import { Brain, Eye, Phone, Bed, AlertTriangle } from "lucide-react";
import { engagementHourly, monthlyTrend } from "@/data/mockData";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

export const Route = createFileRoute("/dashboard/analytics")({ component: Analytics });

const C = ["oklch(0.78 0.18 195)", "oklch(0.7 0.22 305)", "oklch(0.74 0.17 155)", "oklch(0.82 0.17 80)", "oklch(0.65 0.23 25)"];
const tt = { contentStyle: { background: "oklch(0.21 0.03 260)", border: "1px solid oklch(0.3 0.03 265)", borderRadius: 12 } };

function Analytics() {
  const radar = [
    { metric: "Attention", v: 82 }, { metric: "Participation", v: 71 },
    { metric: "Punctuality", v: 89 }, { metric: "Engagement", v: 76 },
    { metric: "Discipline", v: 84 }, { metric: "Consistency", v: 78 },
  ];

  return (
    <>
      <Topbar title="AI Analytics" subtitle="Behavioral intelligence across 1,248 students" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Avg attention score" value="82%" icon={Eye} accent="primary" trend={{ value: 3.2, up: true }} />
          <StatCard label="Phone detections" value="48" icon={Phone} accent="warning" trend={{ value: 11, up: false }} />
          <StatCard label="Sleeping incidents" value="7" icon={Bed} accent="destructive" trend={{ value: 5, up: false }} />
          <StatCard label="At-risk students" value="12" icon={AlertTriangle} accent="accent" />
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5 lg:col-span-2">
            <h3 className="font-semibold flex items-center gap-2"><Brain className="size-4 text-primary" /> Hourly engagement signals</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <AreaChart data={engagementHourly}>
                  <defs>
                    <linearGradient id="att" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={C[0]} stopOpacity={0.5} /><stop offset="100%" stopColor={C[0]} stopOpacity={0} /></linearGradient>
                    <linearGradient id="ph" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={C[4]} stopOpacity={0.5} /><stop offset="100%" stopColor={C[4]} stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid stroke="oklch(0.3 0.03 265 / 30%)" strokeDasharray="3 3" />
                  <XAxis dataKey="hour" stroke="oklch(0.68 0.03 260)" fontSize={12} />
                  <YAxis stroke="oklch(0.68 0.03 260)" fontSize={12} />
                  <Tooltip {...tt} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="attention" stroke={C[0]} strokeWidth={2.5} fill="url(#att)" />
                  <Area type="monotone" dataKey="phoneUse" stroke={C[4]} strokeWidth={2} fill="url(#ph)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Behavioral radar</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <RadarChart data={radar}>
                  <PolarGrid stroke="oklch(0.3 0.03 265 / 50%)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "oklch(0.68 0.03 260)", fontSize: 11 }} />
                  <PolarRadiusAxis stroke="oklch(0.3 0.03 265 / 30%)" tick={{ fontSize: 10 }} />
                  <Radar dataKey="v" stroke={C[1]} fill={C[1]} fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Sleep & phone-use distribution</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <BarChart data={engagementHourly}>
                  <CartesianGrid stroke="oklch(0.3 0.03 265 / 30%)" strokeDasharray="3 3" />
                  <XAxis dataKey="hour" stroke="oklch(0.68 0.03 260)" fontSize={12} />
                  <YAxis stroke="oklch(0.68 0.03 260)" fontSize={12} />
                  <Tooltip {...tt} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="phoneUse" fill={C[3]} radius={[6,6,0,0]} />
                  <Bar dataKey="sleeping" fill={C[4]} radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Attendance prediction (next 12 months)</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid stroke="oklch(0.3 0.03 265 / 30%)" strokeDasharray="3 3" />
                  <XAxis dataKey="m" stroke="oklch(0.68 0.03 260)" fontSize={12} />
                  <YAxis stroke="oklch(0.68 0.03 260)" fontSize={12} domain={[80,100]} />
                  <Tooltip {...tt} />
                  <Line type="monotone" dataKey="rate" stroke={C[2]} strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
