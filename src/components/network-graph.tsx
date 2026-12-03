import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";

import type { NetworkAccount, TransferLink } from "@/lib/demo-data";

const ForceGraphCanvas = lazy(() => import("./force-graph-canvas"));

interface NetworkGraphProps {
  accounts: NetworkAccount[];
  links: TransferLink[];
  onSelectAccount: (account: NetworkAccount) => void;
  compact?: boolean;
}

export function NetworkGraph({ accounts, links, onSelectAccount, compact = false }: NetworkGraphProps) {
  return (
    <ClientOnly
      fallback={<div className={compact ? "h-[340px] animate-pulse rounded-md bg-muted" : "h-[420px] animate-pulse rounded-md bg-muted"} aria-label="Loading network graph" />}
    >
      <Suspense fallback={<div className={compact ? "h-[340px] animate-pulse rounded-md bg-muted" : "h-[420px] animate-pulse rounded-md bg-muted"} aria-label="Loading network graph" />}>
        <ForceGraphCanvas
          accounts={accounts}
          links={links}
          onSelectAccount={onSelectAccount}
          compact={compact}
        />
      </Suspense>
    </ClientOnly>
  );
}