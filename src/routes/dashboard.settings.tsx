import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/settings")({ component: Settings });

function Settings() {
  const [sensitivity, setSensitivity] = useState([75]);
  const [confidence, setConfidence] = useState([90]);

  return (
    <>
      <Topbar title="Settings" subtitle="Configure cameras, AI, blockchain and notifications" />
      <div className="p-6 grid lg:grid-cols-2 gap-6">
        <Section title="Camera settings" desc="CCTV stream parameters">
          <Field label="Default resolution"><Input defaultValue="1920x1080 @ 24fps" /></Field>
          <Field label="Recording retention (days)"><Input type="number" defaultValue={30} /></Field>
          <Toggle label="Night-vision enhancement" defaultChecked />
          <Toggle label="Motion-only recording" />
        </Section>

        <Section title="AI sensitivity" desc="Detection thresholds">
          <div>
            <Label>Detection sensitivity — {sensitivity[0]}%</Label>
            <Slider value={sensitivity} onValueChange={setSensitivity} max={100} step={1} className="mt-3" />
          </div>
          <div>
            <Label>Face match confidence — {confidence[0]}%</Label>
            <Slider value={confidence} onValueChange={setConfidence} max={100} step={1} className="mt-3" />
          </div>
          <Toggle label="Phone-use detection" defaultChecked />
          <Toggle label="Sleep detection" defaultChecked />
          <Toggle label="Unknown face alerts" defaultChecked />
        </Section>

        <Section title="Blockchain" desc="On-chain anchoring">
          <Field label="Network"><Input defaultValue="Polygon zkEVM Mainnet" /></Field>
          <Field label="Smart contract address"><Input defaultValue="0xA34f8b3e9c2d1f5a7c21d" className="font-mono text-xs" /></Field>
          <Field label="IPFS gateway"><Input defaultValue="https://ipfs.chainsight.io" /></Field>
          <Toggle label="Auto-anchor every attendance event" defaultChecked />
        </Section>

        <Section title="Notifications & theme" desc="Operator preferences">
          <Toggle label="Email digest (daily)" defaultChecked />
          <Toggle label="Push: high-severity alerts" defaultChecked />
          <Toggle label="SMS: intruder detection" />
          <Toggle label="Reduce motion" />
          <div className="pt-2">
            <Label>Theme</Label>
            <div className="mt-2 flex gap-2">
              <Button variant="outline" onClick={() => document.documentElement.classList.remove("light")}>Dark</Button>
              <Button variant="outline" onClick={() => document.documentElement.classList.add("light")}>Light</Button>
            </div>
          </div>
        </Section>

        <div className="lg:col-span-2 flex justify-end gap-2">
          <Button variant="outline">Discard</Button>
          <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground" onClick={() => toast.success("Settings saved")}>Save changes</Button>
        </div>
      </div>
    </>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><Label>{label}</Label><div className="mt-1.5">{children}</div></div>;
}
function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
