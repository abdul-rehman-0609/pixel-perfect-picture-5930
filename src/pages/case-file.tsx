import {
  BadgeCheck,
  Check,
  CheckCheck,
  CircleCheck,
  Download,
  FileCheck2,
  FileText,
  Fingerprint,
  LoaderCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DETECTED_RING, INITIAL_TRANSACTIONS } from "@/lib/demo-data";
import { useDemoState, type CaseStatus } from "@/lib/demo-state";

const CASE_STAGES: CaseStatus[] = ["Open", "Under Review", "Approved", "Filed"];
const numberFormat = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

const auditEvents = [
  { time: "14:32:18 PKT", action: "Ring RING-0427 assembled", actor: "TR@CE Graph Engine", hash: "0x3fa9c24b" },
  { time: "14:32:19 PKT", action: "Risk explanation attached", actor: "TR@CE Explainability", hash: "0xa12d0e7f" },
  { time: "14:33:04 PKT", action: "Case opened for review", actor: "Sana Ahmed · Analyst", hash: "0x91ce44ab" },
];

export function CaseFile() {
  const {
    caseStatus,
    caseNotes,
    reportGenerated,
    setCaseStatus,
    setCaseNotes,
    setReportGenerated,
  } = useDemoState();
  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const activeStage = CASE_STAGES.indexOf(caseStatus);

  const verifyLedger = () => {
    setVerifying(true);
    window.setTimeout(() => {
      setVerified(true);
      setVerifying(false);
    }, 850);
  };

  const downloadReport = async () => {
    const { jsPDF } = await import("jspdf");
    const document = new jsPDF({ unit: "pt", format: "a4" });
    const left = 44;
    const width = 507;
    let cursor = 48;

    document.setFont("helvetica", "bold");
    document.setFontSize(18);
    document.text("SUSPICIOUS TRANSACTION REPORT", left, cursor);
    cursor += 21;
    document.setFont("helvetica", "normal");
    document.setFontSize(9);
    document.text("goAML-style demonstration preview · Not an official filing", left, cursor);
    cursor += 22;

    const sections = [
      ["REPORTING ENTITY", "TR@CE Demo Bank · Pakistan · Reporting reference TR-STR-0427"],
      ["SUBJECTS", "10 linked accounts · Case RING-0427 · Primary account PK-WLT-8841"],
      ["TRANSACTION SUMMARY", `18 observed transfers · PKR ${numberFormat.format(DETECTED_RING.totalMoved)} · ${DETECTED_RING.timeSpan}`],
      ["GROUNDS FOR SUSPICION", "Funds from 14 wallets converged on linked accounts within 3 hours. Transfers moved onward within minutes, repeatedly just below PKR 3M, with overlapping device fingerprints across multiple identities."],
      ["ANALYST NOTES", caseNotes || "No analyst notes added."],
    ];

    for (const [heading, text] of sections) {
      if (cursor > 720) {
        document.addPage();
        cursor = 48;
      }
      document.setFont("helvetica", "bold");
      document.setFontSize(9);
      document.text(heading ?? "", left, cursor);
      cursor += 13;
      document.setFont("helvetica", "normal");
      document.setFontSize(10);
      const wrapped = document.splitTextToSize(text ?? "", width);
      document.text(wrapped, left, cursor);
      cursor += wrapped.length * 14 + 18;
    }

    document.setFontSize(8);
    document.setTextColor(95, 106, 119);
    document.text("Subjects and transactions are fictional demo records generated for a product presentation.", left, 790);
    document.save("TRACE-RING-0427-STR-demo.pdf");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted-foreground">Investigation file · TR-STR-0427</p>
          <h2 className="mt-1 flex flex-wrap items-center gap-2 text-[20px] font-semibold text-foreground">
            Case {DETECTED_RING.id}
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${caseStatus === "Dismissed" ? "bg-muted text-muted-foreground" : "bg-warning/15 text-warning"}`}>{caseStatus}</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setCaseStatus("Dismissed")}>
            <X />Dismiss
          </Button>
          <Button size="sm" onClick={() => setCaseStatus("Approved")}>
            <Check />Approve case
          </Button>
        </div>
      </div>

      <section className="rounded-lg border border-border bg-panel px-4 py-5 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-[12px] font-semibold text-foreground">Case workflow</h3>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Select a stage to update this demo file</p>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">TR-STR-0427</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CASE_STAGES.map((stage, index) => {
            const complete = activeStage >= index && activeStage >= 0;
            const current = caseStatus === stage;
            return (
              <Button
                key={stage}
                variant="ghost"
                onClick={() => setCaseStatus(stage)}
                className={`h-auto min-h-[50px] justify-start gap-2.5 border px-3 text-left ${
                  current ? "border-primary/40 bg-primary/5 text-primary" : complete ? "border-success/30 bg-success/5 text-success" : "border-border text-muted-foreground"
                }`}
              >
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${complete ? "bg-success/10" : "bg-muted"}`}>
                  {complete ? <CheckCheck className="size-3.5" /> : index + 1}
                </span>
                <span className="truncate text-[10px] sm:text-[11px]">{stage}</span>
              </Button>
            );
          })}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
        <div className="space-y-5">
          <section className="rounded-lg border border-border bg-panel">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
              <div>
                <h3 className="text-[13px] font-semibold text-foreground">Analyst review</h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Add internal notes for the review record</p>
              </div>
              <span className="flex size-8 items-center justify-center rounded-md bg-teal/10 text-teal"><FileText className="size-4" /></span>
            </div>
            <div className="space-y-4 p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[9px] font-semibold uppercase text-muted-foreground">Assigned analyst</p><p className="mt-1.5 text-[11px] font-medium text-foreground">Sana Ahmed</p></div>
                <div><p className="text-[9px] font-semibold uppercase text-muted-foreground">Ring confidence</p><p className="mt-1.5 text-[11px] font-medium text-risk">97% · High</p></div>
              </div>
              <label className="block text-[10px] font-semibold text-foreground" htmlFor="analyst-notes">Analyst notes</label>
              <Textarea id="analyst-notes" value={caseNotes} onChange={(event) => setCaseNotes(event.target.value)} className="min-h-[112px] resize-y text-[11px] leading-5" />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                <span className="text-[10px] text-muted-foreground">Saved in this demo session</span>
                <Button variant="outline" size="sm" onClick={() => setCaseStatus("Under Review")}>Mark under review</Button>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-lg border border-border bg-panel">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
              <div>
                <h3 className="text-[13px] font-semibold text-foreground">Audit trail</h3>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Chronological record of case activity</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[9px] font-semibold text-success">
                <BadgeCheck className="size-3.5" />Tamper-proof: verified on ledger
              </span>
            </div>
            <div className="divide-y divide-border/70">
              {auditEvents.map((event, index) => (
                <div key={event.hash} className="flex gap-3 px-4 py-3.5 sm:px-5">
                  <div className="flex flex-col items-center">
                    <span className={`mt-1 size-2 rounded-full ${index === auditEvents.length - 1 ? "bg-primary" : "bg-success"}`} />
                    {index < auditEvents.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-foreground">{event.action}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{event.actor} · {event.time}</p>
                  </div>
                  <code className="shrink-0 self-center font-mono text-[9px] text-muted-foreground">{event.hash}</code>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/40 px-4 py-3 sm:px-5">
              <span className="inline-flex items-center gap-2 text-[10px] text-muted-foreground">
                {verified ? <CircleCheck className="size-3.5 text-success" /> : <Fingerprint className="size-3.5" />}
                {verified ? "Integrity check passed · all hashes match" : verifying ? "Checking the demo ledger…" : "Demo ledger · awaiting verification"}
              </span>
              <Button variant="outline" size="sm" onClick={verifyLedger} disabled={verifying}>
                {verifying ? <LoaderCircle className="animate-spin" /> : <ShieldCheck />}
                {verified ? "Verify again" : "Verify integrity"}
              </Button>
            </div>
          </section>
        </div>

        <section className="overflow-hidden rounded-lg border border-border bg-panel">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
            <div>
              <h3 className="text-[13px] font-semibold text-foreground">goAML STR report</h3>
              <p className="mt-0.5 text-[10px] text-muted-foreground">Suspicious Transaction Report · draft</p>
            </div>
            <span className="flex size-8 items-center justify-center rounded-md bg-teal/10 text-teal"><FileCheck2 className="size-4" /></span>
          </div>
          {!reportGenerated ? (
            <div className="flex min-h-[330px] flex-col items-center justify-center px-6 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><FileText className="size-5" /></span>
              <h4 className="mt-4 text-[13px] font-semibold text-foreground">Report preview is ready</h4>
              <p className="mt-1.5 max-w-[260px] text-[10px] leading-4 text-muted-foreground">Review the reporting entity, linked subjects, transaction summary, and grounds for suspicion.</p>
              <Button className="mt-5" size="sm" onClick={() => setReportGenerated(true)}><FileCheck2 />Generate goAML STR</Button>
            </div>
          ) : (
            <div>
              <div className="space-y-4 p-4 sm:p-5">
                <div className="rounded-md border border-border bg-muted/40 p-3">
                  <p className="text-[8px] font-semibold uppercase text-muted-foreground">Reporting entity</p>
                  <p className="mt-1 text-[10px] font-semibold text-foreground">TR@CE Demo Bank · Pakistan</p>
                  <p className="mt-1 font-mono text-[9px] text-muted-foreground">TR-STR-0427 · Draft · 02 Dec 2026</p>
                </div>
                <div>
                  <p className="text-[9px] font-semibold uppercase text-muted-foreground">Subjects · 10 accounts</p>
                  <p className="mt-1.5 text-[10px] leading-4 text-foreground">Ayesha Khan · Bilal Ahmed · Mahira Javed · Usman Raza · 6 linked accounts</p>
                </div>
                <div>
                  <p className="text-[9px] font-semibold uppercase text-muted-foreground">Transactions · sample</p>
                  <div className="mt-1.5 divide-y divide-border rounded-md border border-border">
                    {INITIAL_TRANSACTIONS.slice(0, 4).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between gap-2 px-2.5 py-2 text-[9px]">
                        <span className="truncate text-muted-foreground">{transaction.sender} → {transaction.receiver}</span>
                        <span className="shrink-0 font-medium tabular-nums text-foreground">PKR {numberFormat.format(transaction.amount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] font-semibold uppercase text-muted-foreground">Grounds for suspicion</p>
                  <p className="mt-1.5 text-[10px] leading-[1.65] text-foreground">Funds from 14 wallets converged within 3 hours, moved onward within minutes, and were structured just under PKR 3M across accounts with shared device signals.</p>
                </div>
                {caseNotes && <p className="border-l-2 border-primary/50 pl-3 text-[10px] italic leading-4 text-muted-foreground">{caseNotes}</p>}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/40 px-4 py-3">
                <span className="text-[9px] text-muted-foreground">Fictional demo data · not an official filing</span>
                <Button size="sm" onClick={downloadReport}><Download />Download PDF</Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}