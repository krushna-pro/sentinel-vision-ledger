import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

export function AuthShell({ title, subtitle, children, footer }: {
  title: string; subtitle: string; children: React.ReactNode; footer: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left art */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
        <Link to="/" className="relative flex items-center gap-2">
          <div className="size-9 rounded-lg bg-gradient-to-br from-primary to-accent grid place-items-center glow">
            <Shield className="size-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">ChainSight</span>
        </Link>
        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight">
            One platform for <span className="gradient-text">CCTV attendance,<br />AI behavior</span> and on-chain trust.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md">
            Join 120+ campuses already operating their classrooms with ChainSight.
          </p>
        </div>
        <div className="relative text-xs text-muted-foreground font-mono">© ChainSight Labs 2025</div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-accent grid place-items-center">
                <Shield className="size-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold">ChainSight</span>
            </Link>
          </div>
          <h1 className="font-display text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-sm text-muted-foreground">{footer}</div>
        </div>
      </div>
    </div>
  );
}
