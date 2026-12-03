import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BellRing,
  CircleAlert,
  FileCheck2,
  GitFork,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useDemoState } from "@/lib/demo-state";
import { DETECTED_RING, isHighRisk, type Transaction } from "@/lib/demo-data";

const numberFormat = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

function RiskPill({ score }: { score: number }) {
  const high = isHighRisk(score);
  const medium = score >= 0.55;
  return (
    <span
      className={`inline-flex min-w-[62px] items-center justify-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold tabular-nums ${
        high
          ? "bg-risk/10 text-risk"
          : medium
            ? "bg-warning/15 text-warning"
            : "bg-secondary text-muted-foreground"
      }`}
    >
      {high && <CircleAlert className="size-3" />}
      {score.toFixed(2)}
    </span>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
  detail,
  tone,
}: {
  label: string;
  value: string;
  icon: typeof Activity;
  detail: string;
  tone: "teal" | "risk" | "warning" | "success";
}) {
  const iconTone = {
    teal: "bg-teal/10 text-teal",
    risk: "bg-risk/10 text-risk",
    warning: "bg-warning/15 text-warning",
    success: "bg-success/10 text-success",
  }[tone];

  return (
    <section className="rounded-lg border border-border bg-panel p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-[25px] font-semibold leading-none tabular-nums text-foreground">{value}</p>
        </div>
        <span className={`flex size-9 shrink-0 items-center justify-center rounded-md ${iconTone}`}>
          <Icon className="size-[17px]" strokeWidth={1.9} />
        </span>
      </div>
      <p className="mt-3 flex items-center gap-1 text-[10px] text-muted-foreground">
        <ArrowUpRight className="size-3 text-success" />
        {detail}
      </p>
    </section>
  );
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  const high = isHighRisk(transaction.riskScore);
  return (
    <tr className={`border-t border-border/70 transition-colors hover:bg-muted/60 ${high ? "alert-pulse" : ""}`}>
      <td className="whitespace-nowrap px-4 py-3.5 text-[11px] tabular-nums text-muted-foreground">{transaction.time}</td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <span className="block text-[12px] font-medium text-foreground">{transaction.sender}</span>
        <span className="mt-0.5 block text-[10px] text-muted-foreground">to {transaction.receiver}</span>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-muted-foreground">{transaction.channel}</td>
      <td className="whitespace-nowrap px-4 py-3.5 text-right text-[11px] font-semibold tabular-nums text-foreground">
        PKR {numberFormat.format(transaction.amount)}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-muted-foreground">{transaction.city}</td>
      <td className="whitespace-nowrap px-4 py-3.5 text-right">
        <RiskPill score={transaction.riskScore} />
      </td>
    </tr>
  );
}

export function LiveMonitor() {
  const {
    transactions,
    alerts,
    paused,
    screenedToday,
    alertsRaised,
    ringsDetected,
    strsFiled,
    setPaused,
    injectMuleRing,
  } = useDemoState();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12px] text-muted-foreground">Tuesday, 02 December 2026 · Pakistan Standard Time</p>
          <h2 className="mt-1 text-[20px] font-semibold text-foreground">Payment activity</h2>
          <p className="mt-1 max-w-2xl text-[12px] leading-5 text-muted-foreground">
            Digital rails are screening continuously across banks and wallet networks.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume transaction stream" : "Pause transaction stream"}>
            {paused ? <Play /> : <Pause />}
            {paused ? "Resume stream" : "Pause stream"}
          </Button>
          <Button size="sm" onClick={injectMuleRing}>
            <Zap />
            Inject mule ring
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Metric label="Transactions screened" value={numberFormat.format(screenedToday)} icon={Activity} detail="+2.4% vs. prior day" tone="teal" />
        <Metric label="Alerts raised" value={numberFormat.format(alertsRaised)} icon={BellRing} detail="12 require review" tone="risk" />
        <Metric label="Rings detected" value={numberFormat.format(ringsDetected)} icon={GitFork} detail="3 newly identified" tone="warning" />
        <Metric label="STRs filed" value={numberFormat.format(strsFiled)} icon={FileCheck2} detail="This reporting period" tone="success" />
      </div>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_316px]">
        <section className="min-w-0 overflow-hidden rounded-lg border border-border bg-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-md bg-teal/10 text-teal">
                <Radio className="size-4" />
              </span>
              <div>
                <h3 className="text-[13px] font-semibold text-foreground">Live transactions</h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Showing the latest {transactions.length} screened transfers</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 text-[10px] font-medium text-muted-foreground">
              <span className={`size-1.5 rounded-full ${paused ? "bg-warning" : "bg-success"}`} />
              {paused ? "Stream paused" : "Streaming"}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-muted/70">
                <tr>
                  <th className="px-4 py-2.5 text-[9px] font-semibold uppercase text-muted-foreground">Time</th>
                  <th className="px-4 py-2.5 text-[9px] font-semibold uppercase text-muted-foreground">Sender / receiver</th>
                  <th className="px-4 py-2.5 text-[9px] font-semibold uppercase text-muted-foreground">Channel</th>
                  <th className="px-4 py-2.5 text-right text-[9px] font-semibold uppercase text-muted-foreground">Amount</th>
                  <th className="px-4 py-2.5 text-[9px] font-semibold uppercase text-muted-foreground">City</th>
                  <th className="px-4 py-2.5 text-right text-[9px] font-semibold uppercase text-muted-foreground">Risk</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => <TransactionRow key={transaction.id} transaction={transaction} />)}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground sm:px-5">
            <span>Risk score threshold: &gt; 0.80</span>
            <span className="inline-flex items-center gap-1.5"><ArrowDownRight className="size-3" /> {transactions.filter((transaction) => isHighRisk(transaction.riskScore)).length} high-risk rows</span>
          </div>
        </section>

        <aside className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-panel">
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-md bg-risk/10 text-risk"><ShieldCheck className="size-4" /></span>
              <div>
                <h3 className="text-[13px] font-semibold text-foreground">Priority alerts</h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Click to open linked ring</p>
              </div>
            </div>
            <span className="rounded-full bg-risk/10 px-2 py-1 text-[10px] font-semibold text-risk">{alerts.length}</span>
          </div>
          <div className="flex-1 divide-y divide-border/70">
            {alerts.slice(0, 5).map((alert) => (
              <Button key={alert.id} asChild variant="ghost" className="h-auto w-full justify-start rounded-none px-4 py-3.5 text-left hover:bg-muted/60">
                <Link to="/ring-explorer" className="flex items-start gap-3 whitespace-normal">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-risk/10 text-risk"><CircleAlert className="size-3.5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-[11px] font-semibold text-foreground">{alert.account}</span>
                      <span className="shrink-0 text-[10px] font-semibold tabular-nums text-risk">{alert.riskScore.toFixed(2)}</span>
                    </span>
                    <span className="mt-1 block text-[10px] leading-4 text-muted-foreground">{alert.detail}</span>
                    <span className="mt-1.5 flex items-center justify-between gap-2 text-[9px] text-muted-foreground">
                      <span>{alert.ringId}</span><span>{alert.time}</span>
                    </span>
                  </span>
                </Link>
              </Button>
            ))}
          </div>
          <div className="border-t border-border p-3">
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link to="/ring-explorer">Open {DETECTED_RING.id}<ArrowUpRight /></Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}