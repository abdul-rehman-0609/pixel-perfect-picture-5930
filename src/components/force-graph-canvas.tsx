import ForceGraph2D from "react-force-graph-2d";
import { useEffect, useMemo, useRef, useState } from "react";

import type { NetworkAccount, TransferLink } from "@/lib/demo-data";

interface ForceGraphCanvasProps {
  accounts: NetworkAccount[];
  links: TransferLink[];
  onSelectAccount: (account: NetworkAccount) => void;
  compact: boolean;
}

export default function ForceGraphCanvas({
  accounts,
  links,
  onSelectAccount,
  compact,
}: ForceGraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 720, height: 420 });
  const [colors, setColors] = useState({ ring: "", node: "", link: "", foreground: "" });
  const ringIds = useMemo(
    () => new Set(accounts.filter((account) => account.isRingMember).map((account) => account.id)),
    [accounts],
  );
  const graphData = useMemo(
    () => ({
      nodes: accounts.map((account) => ({ ...account, id: account.id, val: account.isRingMember ? 7 : 4 })),
      links: links.map((link) => ({ ...link })),
    }),
    [accounts, links],
  );

  useEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement);
    setColors({
      ring: rootStyles.getPropertyValue("--graph-ring").trim(),
      node: rootStyles.getPropertyValue("--graph-node").trim(),
      link: rootStyles.getPropertyValue("--graph-link").trim(),
      foreground: rootStyles.getPropertyValue("--foreground").trim(),
    });

    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const width = Math.floor(entry.contentRect.width);
      if (width > 0) setDimensions({ width, height: compact ? 340 : 420 });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [compact]);

  return (
    <div ref={containerRef} className={compact ? "h-[340px] w-full overflow-hidden rounded-md bg-background" : "h-[420px] w-full overflow-hidden rounded-md bg-background"} aria-label="Interactive transfer network">
      <ForceGraph2D
        graphData={graphData}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="transparent"
        nodeId="id"
        nodeVal={(node) => (ringIds.has(String(node.id)) ? 7 : 4)}
        nodeColor={(node) => (ringIds.has(String(node.id)) ? colors.ring : colors.node)}
        nodeLabel={(node) => `${String(node.name ?? "Account")} · ${String(node.id ?? "")}`}
        linkColor={(link) => (link.isRingEdge ? colors.ring : colors.link)}
        linkWidth={(link) => Math.max(1, Math.log10(Number(link.value ?? 1)) / 1.8)}
        linkDirectionalParticles={(link) => (link.isRingEdge ? 2 : 0)}
        linkDirectionalParticleWidth={1.4}
        linkDirectionalParticleSpeed={0.003}
        cooldownTicks={100}
        onNodeClick={(node) => {
          const account = accounts.find((item) => item.id === String(node.id));
          if (account) onSelectAccount(account);
        }}
        nodeCanvasObject={(node, context, globalScale) => {
          const x = node.x;
          const y = node.y;
          if (typeof x !== "number" || typeof y !== "number") return;
          const isRing = ringIds.has(String(node.id));
          const radius = isRing ? 5.2 : 3.8;
          context.beginPath();
          context.arc(x, y, radius, 0, 2 * Math.PI);
          context.fillStyle = isRing ? colors.ring : colors.node;
          context.fill();
          if (isRing || globalScale > 1.4) {
            context.font = `${Math.max(8, 10 / globalScale)}px Inter, sans-serif`;
            context.textAlign = "center";
            context.textBaseline = "top";
            context.fillStyle = colors.foreground;
            context.fillText(String(node.name ?? node.id), x, y + radius + 3);
          }
        }}
      />
    </div>
  );
}