import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { blockchainTxs } from "@/data/mockData";
import { StatCard } from "@/components/dashboard/StatCard";
import { Link2, ShieldCheck, AlertOctagon, Cpu, Database } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/blockchain")({ component: Blockchain });

function Blockchain() {
  return (
    <>
      <Topbar title="Blockchain Verification" subtitle="Polygon zkEVM · 12s block time" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Records on-chain" value="8,241,392" icon={Database} accent="primary" />
          <StatCard label="Smart contract" value="OPERATIONAL" icon={ShieldCheck} accent="success" />
          <StatCard label="IPFS pins" value="2,341" icon={Cpu} accent="accent" />
          <StatCard label="Suspicious entries" value="0" icon={AlertOctagon} accent="warning" />
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold flex items-center gap-2"><Link2 className="size-4 text-primary" /> Network</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <Row k="Network" v="Polygon zkEVM Mainnet" />
              <Row k="Latest block" v="18,452,341" mono />
              <Row k="Gas price" v="0.034 gwei" mono />
              <Row k="Peers" v="42 / 50" />
              <Row k="Sync" v="100%" highlight />
            </ul>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">Smart contract</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <Row k="Address" v="0xA34f…c21d" mono />
              <Row k="Owner" v="ChainSight Multisig" />
              <Row k="Compiler" v="solc 0.8.24" mono />
              <Row k="Verified" v="Yes — Etherscan" highlight />
              <Row k="Audited by" v="OpenZeppelin" />
            </ul>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-semibold">IPFS storage</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <Row k="Gateway" v="ipfs.chainsight.io" mono />
              <Row k="Pinned objects" v="2,341" />
              <Row k="Total size" v="148 MB" />
              <Row k="Replication" v="3 nodes" highlight />
              <Row k="Status" v="HEALTHY" highlight />
            </ul>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Recent transactions</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border/60">
                  <th className="py-3 pr-4">Hash</th>
                  <th className="py-3 pr-4">Block</th>
                  <th className="py-3 pr-4">Student</th>
                  <th className="py-3 pr-4">Class</th>
                  <th className="py-3 pr-4">Gas (MATIC)</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Time</th>
                </tr>
              </thead>
              <tbody>
                {blockchainTxs.map((tx) => (
                  <tr key={tx.hash} className="border-b border-border/40 hover:bg-secondary/30">
                    <td className="py-3 pr-4 font-mono text-xs text-primary truncate max-w-[200px]">{tx.hash}</td>
                    <td className="py-3 pr-4 font-mono text-xs">{tx.block.toLocaleString()}</td>
                    <td className="py-3 pr-4">{tx.student}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{tx.className}</td>
                    <td className="py-3 pr-4 font-mono text-xs">{tx.gas}</td>
                    <td className="py-3 pr-4">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px]",
                        tx.status === "Confirmed" ? "bg-success/15 text-success" : "bg-warning/15 text-warning")}>{tx.status}</span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">{tx.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ k, v, mono, highlight }: { k: string; v: string; mono?: boolean; highlight?: boolean }) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span className={cn(mono && "font-mono text-xs", highlight && "text-primary font-semibold")}>{v}</span>
    </li>
  );
}
