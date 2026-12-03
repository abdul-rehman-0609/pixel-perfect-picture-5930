import { ArrowDownToLine, ArrowUpFromLine, CircleHelp, GitFork, Network, UsersRound } from "lucide-react";
import { useState } from "react";

import { NetworkGraph } from "@/components/network-graph";
import { Button } from "@/components/ui/button";
import { DETECTED_RING, NETWORK_ACCOUNTS, NETWORK_LINKS, RING_ACCOUNTS, type NetworkAccount } from "@/lib/demo-data";

const numberFormat = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

function SummaryItem({ label, value, icon: Icon }: { label: string; value: string; icon: typeof GitFork }) {
  return (
    <div className="flex min-w-0 items-center gap-3 border-r border-border px-4 py-3 last:border-r-0 sm:px-5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"><Icon className="size-4" /></span>
      <div className="min-w-0">
        <p className="text-[9px] font-semibold uppercase text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-[12px] font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}

export function RingExplorer() {
  const [selectedAccount, setSelectedAccount] = useState<NetworkAccount | null>(RING_ACCOUNTS[0] ?? null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted-foreground">Investigation workspace · detected 02 Dec 2026</p>
          <h2 className="mt-1 flex items-center gap-2 text-[20px] font-semibold text-foreground">
            <span className="font-mono text-teal">{DETECTED_RING.id}</span>
            <span className="rounded-full bg-risk/10 px-2 py-1 text-[10px] font-semibold text-risk">High risk</span>
          </h2>
        </div>
        <Button variant="outline" size="sm" onClick={() => setSelectedAccount(RING_ACCOUNTS[0] ?? null)}>
          <Network />
          Reset selection
        </Button>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-panel">
        <div className="grid grid-cols-2 divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
          <SummaryItem label="Ring members" value={`${DETECTED_RING.members} accounts`} icon={UsersRound} />
          <SummaryItem label="Total moved" value={`PKR ${numberFormat.format(DETECTED_RING.totalMoved)}`} icon={ArrowUpFromLine} />
          <SummaryItem label="Time span" value={DETECTED_RING.timeSpan} icon={ArrowDownToLine} />
          <SummaryItem label="Pattern · confidence" value={`${DETECTED_RING.pattern} · 97%`} icon={GitFork} />
        </div>
      </section>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
        <section className="min-w-0 overflow-hidden rounded-lg border border-border bg-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
            <div>
              <h3 className="text-[13px] font-semibold text-foreground">Transfer network</h3>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{NETWORK_ACCOUNTS.length} accounts · {NETWORK_LINKS.length} observed transfers</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-risk" /> Ring account</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-muted-foreground/50" /> Wider network</span>
            </div>
          </div>
          <div className="p-2 sm:p-4">
            <NetworkGraph accounts={NETWORK_ACCOUNTS} links={NETWORK_LINKS} onSelectAccount={setSelectedAccount} />
          </div>
          <div className="flex items-start gap-2 border-t border-border bg-muted/40 px-4 py-3 text-[10px] leading-4 text-muted-foreground sm:px-5">
            <CircleHelp className="mt-0.5 size-3.5 shrink-0" />
            Select an account to review its flow totals. Transfer line thickness reflects the amount moved.
          </div>
        </section>

        <aside className="rounded-lg border border-border bg-panel">
          <div className="border-b border-border px-4 py-4">
            <p className="text-[9px] font-semibold uppercase text-muted-foreground">Selected account</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-risk/10 text-[12px] font-semibold text-risk">
                {selectedAccount?.name.split(" ").map((part) => part[0]).join("") ?? "--"}
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-[14px] font-semibold text-foreground">{selectedAccount?.name ?? "Select an account"}</h3>
                <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">{selectedAccount?.id ?? ""}</p>
              </div>
            </div>
          </div>
          {selectedAccount && (
            <div className="space-y-4 p-4">
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <span className="text-muted-foreground">Wallet / rail</span><span className="font-medium text-foreground">{selectedAccount.wallet}</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <span className="text-muted-foreground">City</span><span className="font-medium text-foreground">{selectedAccount.city}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-md bg-muted/70 p-3">
                  <p className="text-[9px] font-medium uppercase text-muted-foreground">Total in</p>
                  <p className="mt-1.5 text-[11px] font-semibold text-foreground">PKR {numberFormat.format(selectedAccount.incoming)}</p>
                </div>
                <div className="rounded-md bg-muted/70 p-3">
                  <p className="text-[9px] font-medium uppercase text-muted-foreground">Total out</p>
                  <p className="mt-1.5 text-[11px] font-semibold text-foreground">PKR {numberFormat.format(selectedAccount.outgoing)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3 text-[11px]">
                <span className="text-muted-foreground">Counterparties</span><span className="font-semibold text-foreground">{selectedAccount.counterparties}</span>
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">Risk score</span><span className="font-semibold tabular-nums text-risk">{selectedAccount.riskScore.toFixed(2)}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-risk" style={{ width: `${selectedAccount.riskScore * 100}%` }} /></div>
              </div>
              <div className="rounded-md border border-risk/15 bg-risk/5 px-3 py-2.5 text-[10px] leading-4 text-risk">
                {selectedAccount.isRingMember ? "Member of detected ring RING-0427" : "Connected to the wider transfer network"}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}