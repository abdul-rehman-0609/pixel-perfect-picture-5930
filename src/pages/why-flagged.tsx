import { ArrowRight, Clock3, Fingerprint, GitFork, Network, ScanSearch, WalletCards } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { NetworkGraph } from "@/components/network-graph";
import { Button } from "@/components/ui/button";
import { CONTRIBUTING_FACTORS, DETECTED_RING, NETWORK_LINKS, RING_ACCOUNTS, type NetworkAccount } from "@/lib/demo-data";

const explanations = [
  {
    icon: Network,
    title: "Funds converged from 14 wallets",
    text: "Multiple incoming transfers reached a shared account in Karachi within a 3-hour window.",
    tag: "Fan-in pattern",
  },
  {
    icon: Clock3,
    title: "Money moved onward within minutes",
    text: "Funds passed through linked wallets quickly, leaving little balance at intermediate accounts.",
    tag: "Rapid pass-through",
  },
  {
    icon: WalletCards,
    title: "Amounts clustered below PKR 3M",
    text: "Transfers were repeatedly sized just below the common PKR 3 million reporting threshold.",
    tag: "Amount structuring",
  },
  {
    icon: Fingerprint,
    title: "Device fingerprints were reused",
    text: "Four accounts showed overlapping device signals despite different registered identities.",
    tag: "Shared device",
  },
];

export function WhyFlagged() {
  const [selectedAccount, setSelectedAccount] = useState<NetworkAccount | null>(RING_ACCOUNTS[0] ?? null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted-foreground">Detection rationale · model explanation</p>
          <h2 className="mt-1 text-[20px] font-semibold text-foreground">Why {DETECTED_RING.id} was flagged</h2>
          <p className="mt-1 max-w-2xl text-[12px] leading-5 text-muted-foreground">A reviewable explanation of the signals behind this suspicious transfer network.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setSelectedAccount(RING_ACCOUNTS[0] ?? null)}>
          <ScanSearch />
          Focus ring
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
          <div>
            <h3 className="text-[13px] font-semibold text-foreground">Key transaction subgraph</h3>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Core ring members and material transfers only</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-risk/10 px-2.5 py-1 text-[10px] font-semibold text-risk">
            <span className="size-1.5 rounded-full bg-risk" /> 97% confidence
          </span>
        </div>
        <div className="p-2 sm:px-5 sm:py-3">
          <NetworkGraph
            accounts={RING_ACCOUNTS}
            links={NETWORK_LINKS.filter((link) => link.isRingEdge)}
            onSelectAccount={setSelectedAccount}
            compact
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-3 text-[10px] text-muted-foreground sm:px-5">
          <span>Selected account: <strong className="font-semibold text-foreground">{selectedAccount?.name ?? "None"}</strong></span>
          <span>RING-0427 · 10 accounts · 18 key transfers</span>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
        <section className="rounded-lg border border-border bg-panel">
          <div className="border-b border-border px-4 py-4 sm:px-5">
            <h3 className="text-[13px] font-semibold text-foreground">Plain-language findings</h3>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Signals prioritized for analyst review</p>
          </div>
          <div className="divide-y divide-border/70">
            {explanations.map((item, index) => (
              <div key={item.title} className="flex gap-3.5 px-4 py-4 sm:px-5">
                <span className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${index === 0 ? "bg-risk/10 text-risk" : "bg-muted text-muted-foreground"}`}>
                  <item.icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h4 className="text-[12px] font-semibold text-foreground">{item.title}</h4>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-medium text-muted-foreground">{item.tag}</span>
                  </div>
                  <p className="mt-1.5 max-w-2xl text-[11px] leading-[1.65] text-muted-foreground">{item.text}</p>
                </div>
                <span className="hidden pt-1 text-[10px] font-semibold tabular-nums text-foreground sm:block">0{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border px-4 py-3 sm:px-5">
            <Button asChild variant="link" size="sm" className="h-auto p-0 text-[11px]">
              <a href="/case-file">Review case file<ArrowRight /></a>
            </Button>
          </div>
        </section>

        <section className="rounded-lg border border-border bg-panel">
          <div className="border-b border-border px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-[13px] font-semibold text-foreground">Contributing factors</h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Relative contribution to ring score</p>
              </div>
              <span className="flex size-8 items-center justify-center rounded-md bg-teal/10 text-teal"><GitFork className="size-4" /></span>
            </div>
          </div>
          <div className="h-[244px] px-3 py-4 sm:px-4" role="img" aria-label="Bar chart of risk contributors">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CONTRIBUTING_FACTORS} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 3 }}>
                <CartesianGrid horizontal={false} stroke="var(--color-border)" strokeDasharray="3 4" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis type="category" dataKey="factor" width={112} axisLine={false} tickLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }} />
                <Tooltip cursor={{ fill: "var(--color-muted)" }} contentStyle={{ borderRadius: 6, borderColor: "var(--color-border)", backgroundColor: "var(--color-panel)", fontSize: 11 }} />
                <Bar dataKey="score" name="Contribution" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={17} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground sm:px-5">
            <span>Weighted risk contribution</span><span className="font-medium text-foreground">0–100 score</span>
          </div>
        </section>
      </div>
    </div>
  );
}