import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import {
  alertFromTransaction,
  INITIAL_ALERTS,
  INITIAL_TRANSACTIONS,
  isHighRisk,
  makeLiveTransaction,
  type DemoAlert,
  type Transaction,
} from "@/lib/demo-data";

export type CaseStatus = "Open" | "Under Review" | "Approved" | "Filed" | "Dismissed";

interface DemoState {
  transactions: Transaction[];
  alerts: DemoAlert[];
  paused: boolean;
  screenedToday: number;
  alertsRaised: number;
  ringsDetected: number;
  strsFiled: number;
  caseStatus: CaseStatus;
  caseNotes: string;
  reportGenerated: boolean;
  setPaused: (paused: boolean) => void;
  injectMuleRing: () => void;
  setCaseStatus: (status: CaseStatus) => void;
  setCaseNotes: (notes: string) => void;
  setReportGenerated: (generated: boolean) => void;
}

const DemoStateContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [paused, setPaused] = useState(false);
  const [screenedToday, setScreenedToday] = useState(584_291);
  const [alertsRaised, setAlertsRaised] = useState(128);
  const [ringsDetected] = useState(14);
  const [strsFiled] = useState(9);
  const [caseStatus, setCaseStatus] = useState<CaseStatus>("Open");
  const [caseNotes, setCaseNotes] = useState(
    "Review shared device fingerprints across the linked wallet accounts before filing.",
  );
  const [reportGenerated, setReportGenerated] = useState(false);
  const sequenceRef = useRef(INITIAL_TRANSACTIONS.length + 1);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      const transaction = makeLiveTransaction(sequenceRef.current);
      sequenceRef.current += 1;
      setTransactions((current) => [transaction, ...current].slice(0, 12));
      setScreenedToday((current) => current + 1);

      if (isHighRisk(transaction.riskScore)) {
        setAlerts((current) => [alertFromTransaction(transaction), ...current].slice(0, 8));
        setAlertsRaised((current) => current + 1);
      }
    }, 1_500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const injectMuleRing = () => {
    const newTransactions = Array.from({ length: 5 }, (_, offset) => {
      const transaction = makeLiveTransaction(sequenceRef.current + offset, true);
      return transaction;
    });
    sequenceRef.current += newTransactions.length;
    const newestFirst = [...newTransactions].reverse();
    setTransactions((current) => [...newestFirst, ...current].slice(0, 12));
    setAlerts((current) => [...newestFirst.map(alertFromTransaction), ...current].slice(0, 8));
    setScreenedToday((current) => current + newTransactions.length);
    setAlertsRaised((current) => current + newTransactions.length);
  };

  return (
    <DemoStateContext.Provider
      value={{
        transactions,
        alerts,
        paused,
        screenedToday,
        alertsRaised,
        ringsDetected,
        strsFiled,
        caseStatus,
        caseNotes,
        reportGenerated,
        setPaused,
        injectMuleRing,
        setCaseStatus,
        setCaseNotes,
        setReportGenerated,
      }}
    >
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState(): DemoState {
  const context = useContext(DemoStateContext);
  if (!context) throw new Error("useDemoState must be used within DemoProvider.");
  return context;
}