import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { liveFeeds, aiAlerts } from "@/data/mockData";
import { Camera, Wifi, AlertTriangle, Activity, Eye, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dashboard/monitoring")({ component: Monitoring });

function Monitoring() {
  const [isLive, setIsLive] = useState(false);
  const [detectedStudents, setDetectedStudents] = useState<string[]>([]);

  // Simulate checking for live camera client connection
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/"); // Check backend health
        if (response.ok) {
          // If backend is up, we're ready to receive
          setIsLive(true);
        }
      } catch (e) {
        setIsLive(false);
      }
    };
    checkStatus();
    const timer = setInterval(checkStatus, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Topbar title="Live Classroom Monitoring" subtitle={`${liveFeeds.length} feeds online · streaming at 1080p`} />
      <div className="p-6 grid lg:grid-cols-[1fr_320px] gap-6">
        <div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* The Main CCTV Feed (Your Webcam) */}
            <div className="glass rounded-2xl overflow-hidden hover:glow transition col-span-2 row-span-2 border-2 border-primary/30">
              <div className="relative aspect-video bg-black flex items-center justify-center">
                {isLive ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                      <Camera className="size-10 text-primary" />
                    </div>
                    <p className="mt-4 text-sm font-mono text-primary">LIVE CAMERA FEED ACTIVE</p>
                    <p className="text-[10px] text-muted-foreground mt-2">Check the local "Sentinel Vision" window on your laptop</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <PlayCircle className="size-12 text-muted-foreground mx-auto" />
                    <p className="mt-2 text-sm text-muted-foreground">Camera client not detected</p>
                    <Button variant="outline" size="sm" className="mt-4 text-[10px]" onClick={() => window.location.reload()}>
                      Retry Connection
                    </Button>
                  </div>
                )}
                
                {/* Real-time Overlay simulation */}
                {isLive && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-mono bg-black/60 px-2 py-1 rounded">
                    <span className="size-2 rounded-full bg-destructive animate-pulse" />
                    <span>CAM-01: MAIN LECTURE HALL</span>
                  </div>
                )}
              </div>
              <div className="p-4 bg-secondary/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-success font-medium">
                      <Wifi className="size-3" /> STABLE
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
                      <Eye className="size-3" /> AI TRACKING
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground font-mono">
                    192.168.1.104:8000
                  </div>
                </div>
              </div>
            </div>

            {/* Other static feeds */}
            {liveFeeds.slice(1).map((f) => (
              <div key={f.id} className="glass rounded-2xl overflow-hidden opacity-60 grayscale hover:grayscale-0 transition">
                <div className="relative aspect-video bg-gradient-to-br from-secondary to-card">
                  <div className="absolute inset-0 grid-bg opacity-20" />
                  <div className="absolute top-2 left-2 text-[8px] font-mono bg-black/40 px-1 rounded">OFFLINE</div>
                </div>
                <div className="p-3">
                  <div className="font-semibold text-xs">{f.room}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5 border-l-4 border-primary">
            <h3 className="font-semibold flex items-center gap-2"><Activity className="size-4 text-primary" /> Live detection</h3>
            <div className="mt-4 space-y-3 text-sm">
              <Row label="Camera Status" value={isLive ? "CONNECTED" : "DISCONNECTED"} highlight={isLive} />
              <Row label="AI Pipeline" value="Active" />
              <Row label="Inference" value="YOLOv8 + FaceNet" mono />
              <Row label="Latency" value="28ms" />
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Recent Alerts</h3>
            <ul className="mt-4 space-y-3 text-sm max-h-80 overflow-y-auto">
              {aiAlerts.map((a, i) => (
                <li key={i} className="flex gap-3 p-2 rounded-lg hover:bg-white/5 transition">
                  <span className={cn("mt-1.5 size-2 rounded-full",
                    a.severity === "high" ? "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]" : a.severity === "medium" ? "bg-warning" : "bg-primary")} />
                  <div className="flex-1">
                    <div className="text-xs font-medium">{a.type}</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{a.student} · {a.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
            <p className="text-[10px] text-primary font-medium uppercase tracking-wider">Mentor Instruction</p>
            <p className="text-xs text-muted-foreground mt-1">
              Run <code className="bg-black/40 px-1 rounded">python camera_client.py</code> to start the real-time AI processing.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}


function Row({ label, value, highlight, mono }: { label: string; value: string; highlight?: boolean; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn(mono && "font-mono text-xs", highlight && "text-primary font-semibold")}>{value}</span>
    </div>
  );
}
