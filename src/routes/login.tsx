import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@university.edu");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState<"admin" | "teacher">("admin");
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || password.length < 6) { toast.error("Enter a valid email and 6+ char password"); return; }
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success(`Welcome back, ${role === "admin" ? "Administrator" : "Professor"}`);
      navigate({ to: "/dashboard" });
    }, 700);
  }

  return (
    <AuthShell
      title="Sign in to your console"
      subtitle="Access live monitoring, analytics and on-chain records."
      footer={<>No account? <Link to="/register" className="text-primary hover:underline">Create one</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="flex p-1 bg-secondary/50 rounded-lg mb-4">
          <button 
            type="button"
            onClick={() => setRole("admin")}
            className={cn("flex-1 py-1.5 text-xs font-medium rounded-md transition-all", role === "admin" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            Admin
          </button>
          <button 
            type="button"
            onClick={() => setRole("teacher")}
            className={cn("flex-1 py-1.5 text-xs font-medium rounded-md transition-all", role === "teacher" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            Teacher
          </button>
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot?</Link>
          </div>
          <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5" />
        </div>
        <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground">
          {loading ? "Authenticating…" : "Sign in"}
        </Button>
      </form>
    </AuthShell>
  );
}
