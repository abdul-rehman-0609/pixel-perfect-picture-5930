import { createFileRoute } from "@tanstack/react-router";

import { LiveMonitor } from "@/pages/live-monitor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Live Monitor | TR@CE" },
      {
        name: "description",
        content: "Monitor Pakistan's digital payment activity, emerging alerts, and suspicious transfer rings in real time.",
      },
      { property: "og:title", content: "Live Monitor | TR@CE" },
      {
        property: "og:description",
        content: "Monitor Pakistan's digital payment activity, emerging alerts, and suspicious transfer rings in real time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LiveMonitor,
});