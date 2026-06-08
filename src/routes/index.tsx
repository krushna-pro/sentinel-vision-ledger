import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Shield, Brain, Camera, BarChart3, Lock, Cpu, Zap, ArrowRight,
  CheckCircle2, Activity, Database, Eye, Github, Twitter, Linkedin,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: Landing });

function Landing() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-40 glass">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-accent grid place-items-center glow">
              <Shield className="size-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">ChainSight</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#flow" className="hover:text-foreground transition">How it works</a>
            <a href="#tech" className="hover:text-foreground transition">Technology</a>
            <a href="#testimonials" className="hover:text-foreground transition">Reviews</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
            <Link to="/dashboard"><Button size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">Launch Console</Button></Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs animate-pulse-glow">
            <Activity className="size-3 text-primary" />
            <span>Live · 2,341 attendance records verified on-chain today</span>
          </div>
          <h1 className="mt-8 font-display text-5xl md:text-7xl font-bold leading-tight">
            Attendance, <span className="gradient-text">re-engineered</span><br />for the AI era.
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
            ChainSight turns every classroom CCTV into an immutable, AI-powered analytics surface.
            Face recognition for attendance, behavior intelligence for engagement, blockchain for trust.
          </p>
          <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
            <Link to="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground glow">
                Open Live Dashboard <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline">Request a demo</Button>
            </Link>
          </div>

          {/* Floating stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: "Faces / sec", value: "240", icon: Eye },
              { label: "Accuracy", value: "99.4%", icon: Brain },
              { label: "Campuses", value: "120+", icon: Camera },
              { label: "On-chain records", value: "8.2M", icon: Database },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5 text-left hover:glow transition">
                <s.icon className="size-5 text-primary" />
                <div className="mt-3 text-3xl font-display font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-primary font-mono">Platform</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">Everything an institution needs.</h2>
          <p className="mt-4 text-muted-foreground">From the camera to the smart contract — one continuous pipeline.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { i: Camera, t: "CCTV Face Recognition", d: "Real-time multi-face detection across thousands of feeds, no manual roll calls." },
            { i: Lock, t: "Blockchain Verified", d: "Every attendance event hashed and stored on an immutable ledger." },
            { i: Brain, t: "Behavior Analytics", d: "Detect attention, sleep, phone use and engagement at classroom scale." },
            { i: BarChart3, t: "Predictive Insights", d: "Forecast at-risk students with ML-driven attendance & behavior models." },
            { i: Zap, t: "Real-time Alerts", d: "Push notifications the moment anomalies, intruders or low engagement occur." },
            { i: Cpu, t: "Edge AI Ready", d: "Run inference on-device for sub-100ms latency and privacy-first deployment." },
          ].map((f) => (
            <div key={f.t} className="glass rounded-2xl p-6 hover:-translate-y-1 transition group">
              <div className="size-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 grid place-items-center group-hover:glow transition">
                <f.i className="size-5 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flow */}
      <section id="flow" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-accent font-mono">Pipeline</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold">How it works.</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-4 gap-4">
          {[
            { n: "01", t: "CCTV Capture", d: "Continuous video streams from classroom cameras." },
            { n: "02", t: "AI Recognition", d: "Face matching + behavior models detect students & state." },
            { n: "03", t: "Smart Contract", d: "Attendance hash signed and broadcast on-chain." },
            { n: "04", t: "Insight Layer", d: "Dashboards, reports and predictions for staff." },
          ].map((step, i) => (
            <div key={step.n} className="relative glass rounded-2xl p-6">
              <div className="font-mono text-xs text-primary">{step.n}</div>
              <h3 className="mt-2 text-lg font-semibold">{step.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.d}</p>
              {i < 3 && <ArrowRight className="hidden md:block absolute -right-3 top-1/2 size-5 text-primary/60" />}
            </div>
          ))}
        </div>
      </section>

      {/* Tech */}
      <section id="tech" className="mx-auto max-w-7xl px-6 py-24">
        <div className="glass rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary font-mono">Stack</div>
              <h2 className="mt-3 text-4xl font-bold">Built on a serious foundation.</h2>
              <p className="mt-4 text-muted-foreground">A modern, modular pipeline — every layer pluggable, every event auditable.</p>
              <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                {["YOLOv8 Detection","FaceNet Embeddings","Ethereum L2","IPFS Storage","WebRTC Streaming","TensorRT Inference","Zero-Knowledge Proofs","Recharts Analytics"].map(t => (
                  <div key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-primary" />{t}</div>
                ))}
              </div>
            </div>
            <div className="font-mono text-xs glass rounded-2xl p-5 overflow-hidden">
              <div className="flex gap-1.5 mb-3">
                <div className="size-2.5 rounded-full bg-destructive/70" />
                <div className="size-2.5 rounded-full bg-warning/70" />
                <div className="size-2.5 rounded-full bg-success/70" />
              </div>
              <pre className="text-muted-foreground leading-relaxed">
<span className="text-primary">$ chainsight</span> verify --student STU-1042
✓ Face match (97.4% confidence)
✓ Tx broadcast 0x8a3f...c21d
✓ Block 18,452,341 confirmed
✓ IPFS pinned QmXf...9k2
<span className="text-accent">→ attendance immutable.</span>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center"><h2 className="text-4xl md:text-5xl font-bold">Trusted by forward-thinking campuses.</h2></div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { q: "We replaced 14 manual processes with one console. Attendance disputes dropped to zero.", n: "Dr. Anita Rao", r: "Dean, IIT Hyderabad" },
            { q: "The behavioral analytics flagged at-risk students weeks before grades did.", n: "Prof. M. Karthik", r: "Head of CS, NIT" },
            { q: "Auditors love the on-chain trail. Students love that nobody can fake their record.", n: "Lt. Col. R. Mehta", r: "Registrar, DSU" },
          ].map((t) => (
            <div key={t.n} className="glass rounded-2xl p-6">
              <p className="text-sm leading-relaxed">"{t.q}"</p>
              <div className="mt-6 pt-4 border-t border-border/60">
                <div className="font-semibold text-sm">{t.n}</div>
                <div className="text-xs text-muted-foreground">{t.r}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <div className="glass rounded-3xl p-12 relative overflow-hidden glow">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="relative">
            <h2 className="text-4xl font-bold">See the future of campus operations.</h2>
            <p className="mt-3 text-muted-foreground">Spin up a live demo in seconds. No CCTV needed.</p>
            <Link to="/dashboard"><Button size="lg" className="mt-8 bg-gradient-to-r from-primary to-accent text-primary-foreground">Launch the dashboard <ArrowRight className="ml-2 size-4" /></Button></Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 mt-10">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-md bg-gradient-to-br from-primary to-accent grid place-items-center"><Shield className="size-3.5 text-primary-foreground" /></div>
            <span>© 2025 ChainSight Labs. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-foreground"><Github className="size-4" /></a>
            <a href="#" className="hover:text-foreground"><Twitter className="size-4" /></a>
            <a href="#" className="hover:text-foreground"><Linkedin className="size-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
