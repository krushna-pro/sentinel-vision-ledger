import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPage });

function ForgotPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) { toast.error("Enter a valid email"); return; }
    setSent(true);
    toast.success("Reset link sent to your inbox");
  }

  return (
    <AuthShell
      title="Reset password"
      subtitle="We'll email you a secure link to set a new one."
      footer={<>Remembered it? <Link to="/login" className="text-primary hover:underline">Back to sign in</Link></>}
    >
      {sent ? (
        <div className="glass rounded-xl p-6 text-sm">
          Check <b>{email}</b> for a reset link. It expires in 30 minutes.
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" placeholder="you@university.edu" /></div>
          <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground">Send reset link</Button>
        </form>
      )}
    </AuthShell>
  );
}
