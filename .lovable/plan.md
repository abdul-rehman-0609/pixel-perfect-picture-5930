# TR@CE Compliance Demo

## Experience
- Build a desktop-first compliance dashboard with a collapsible dark navy sidebar, white work area, teal accents, and clear high/medium-risk states.
- Add five linked screens: Live Monitor at `/`, Ring Explorer, Why Flagged, Case File & Report, and About.
- Use one shared mock dataset centered on `RING-0427`, Pakistani names, account IDs, cities, payment channels, and PKR amounts so the ring stays consistent across screens.

## Screen behavior
- **Live Monitor:** KPI totals, a transaction table that adds a mock transfer about every 1.5 seconds, pause/play, an Inject mule ring action, and a linked alerts list. High-risk rows enter the alert list; selecting an alert opens its ring.
- **Ring Explorer:** An interactive transfer graph showing the highlighted ring within a broader network, with selectable account details and a ring summary.
- **Why Flagged:** A focused ring graph, plain-language detection reasons, and a chart of contributing factors.
- **Case File & Report:** Clickable case status steps, editable analyst notes, approve/dismiss actions, a goAML-style report preview with PDF download, and an animated integrity verification state with a sample audit trail.
- **About:** Explain the Pakistan-specific problem, TR@CE workflow, target customers, and named team.

## Technical approach
- Keep the demo frontend-only with deterministic mock data and in-browser state; do not add login, backend, or external data services.
- Use TanStack file-based routes and a shared sidebar shell; preserve navigation state for the selected ring across the screens.
- Use the existing design tokens and UI controls, adding only the graph dependency or focused graph implementation required for interactive nodes and transfers.
- Give every screen its own title, description, Open Graph title/description, and Twitter card metadata.
- Add focused tests for the shared ring/data behavior and verify key interactions in the running preview.