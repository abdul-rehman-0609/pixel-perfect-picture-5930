import { ArrowRight, Building2, CircleDollarSign, FileCheck2, GitFork, Landmark, Network, ScanSearch, ShieldCheck, WalletCards } from "lucide-react";

const flow = [
  { label: "Screening", detail: "All payment rails", icon: ScanSearch },
  { label: "Graph AI", detail: "Detect flow patterns", icon: Network },
  { label: "Ring assembly", detail: "Link accounts", icon: GitFork },
  { label: "Explanation", detail: "Show the signals", icon: ShieldCheck },
  { label: "Audit ledger", detail: "Record every action", icon: FileCheck2 },
  { label: "goAML report", detail: "Prepare the STR", icon: ArrowRight },
];

const customers = [
  { label: "Commercial banks", icon: Landmark },
  { label: "EMIs & wallets", icon: WalletCards },
  { label: "Microfinance banks", icon: Building2 },
];

const team = [
  { name: "Osama", role: "Product & strategy" },
  { name: "Zuberi", role: "Data & intelligence" },
  { name: "Abdul Rehman", role: "Engineering" },
];

export function About() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg border border-border bg-panel">
        <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 lg:p-9">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase text-teal"><span className="size-1.5 rounded-full bg-teal" />Transaction Regulatory & Compliance Engine</p>
            <h2 className="mt-3 max-w-3xl text-[28px] font-semibold leading-[1.15] text-foreground sm:text-[34px]">Money movement has a shape.<br /><span className="text-teal">TR@CE helps teams see it.</span></h2>
            <p className="mt-4 max-w-2xl text-[12px] leading-[1.8] text-muted-foreground">
              Pakistan’s digital payments are growing fast across banks and mobile wallets. When mule accounts move funds between rails, manual AML reviews can struggle to connect the flow in time.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 self-center">
            <div className="rounded-md border border-border bg-muted/50 p-4">
              <CircleDollarSign className="size-4 text-teal" />
              <p className="mt-3 text-[19px] font-semibold text-foreground">PKR</p>
              <p className="mt-1 text-[9px] leading-4 text-muted-foreground">Built around local payment behavior</p>
            </div>
            <div className="rounded-md border border-border bg-muted/50 p-4">
              <GitFork className="size-4 text-risk" />
              <p className="mt-3 text-[19px] font-semibold text-foreground">Flow-first</p>
              <p className="mt-1 text-[9px] leading-4 text-muted-foreground">Connects accounts, not just events</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-panel">
        <div className="border-b border-border px-4 py-4 sm:px-6">
          <p className="text-[9px] font-semibold uppercase text-muted-foreground">From signal to action</p>
          <h3 className="mt-1 text-[15px] font-semibold text-foreground">One reviewable compliance workflow</h3>
        </div>
        <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-6">
          {flow.map((step, index) => (
            <div key={step.label} className="relative min-w-0 px-4 py-5 sm:px-5">
              <span className="flex size-9 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><step.icon className="size-[17px]" /></span>
              <p className="mt-3 text-[11px] font-semibold text-foreground">{step.label}</p>
              <p className="mt-1 text-[9px] leading-4 text-muted-foreground">{step.detail}</p>
              {index < flow.length - 1 && <ArrowRight className="absolute right-2 top-7 hidden size-3.5 text-muted-foreground/60 lg:block" />}
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <section className="rounded-lg border border-border bg-panel">
          <div className="border-b border-border px-4 py-4 sm:px-5">
            <p className="text-[9px] font-semibold uppercase text-muted-foreground">Who it serves</p>
            <h3 className="mt-1 text-[14px] font-semibold text-foreground">For Pakistan’s regulated financial ecosystem</h3>
          </div>
          <div className="grid gap-2 p-4 sm:grid-cols-3 sm:p-5">
            {customers.map((customer) => (
              <div key={customer.label} className="flex items-center gap-3 rounded-md border border-border bg-background px-3 py-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-teal/10 text-teal"><customer.icon className="size-4" /></span>
                <span className="text-[10px] font-medium leading-4 text-foreground">{customer.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-border bg-panel">
          <div className="border-b border-border px-4 py-4 sm:px-5">
            <p className="text-[9px] font-semibold uppercase text-muted-foreground">The team</p>
            <h3 className="mt-1 text-[14px] font-semibold text-foreground">Built at FAST NUCES</h3>
          </div>
          <div className="divide-y divide-border/70 px-4 sm:px-5">
            {team.map((member, index) => (
              <div key={member.name} className="flex items-center gap-3 py-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">0{index + 1}</span>
                <div><p className="text-[11px] font-semibold text-foreground">{member.name}</p><p className="mt-0.5 text-[9px] text-muted-foreground">{member.role}</p></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="text-center text-[9px] leading-4 text-muted-foreground">TR@CE is shown here as a frontend demonstration using fictional transaction data. It does not submit regulatory reports.</p>
    </div>
  );
}