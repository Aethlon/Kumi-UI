# Node canvas

Interactive n8n-style pan/zoom workflow node canvas with draggable nodes, typed port wiring, topological execution simulation, minimap HUD, and parameter inspector.

## Motion

- Nodes enter on a staggered reveal and edges draw in once over 1.5s (`stroke-dashoffset`, `--ease-smooth`; instant under reduced motion); the add-node menu and pending-connection banner run staged `s02-menu-in` / `s02-menu-out` before unmounting.
- The zoom readout pops on change, and edge highlights tween stroke width and opacity.
- Port handles keep a 44px touch hit area around their 12px dot; every transition collapses under `prefers-reduced-motion`.

## When to use

- Visual orchestration editors, agentic runbook builders, or multi-branch automation pipelines.
- Inspecting multi-node graph topologies with execution latencies, tokens, and payloads.

## Do not use when

- A linear step list is enough — use `AgentPlan` or `AgentTrail` instead.
- Read-only hierarchical reporting — use `AgentOrgChart` or `AgentTree`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` / `defaultNodes` | `NodeCanvasNode[]` | `[]` | Controlled or initial graph nodes with coordinates, ports, and telemetry |
| `edges` / `defaultEdges` | `NodeCanvasEdge[]` | `[]` | Controlled or initial directed port connections |
| `selectedNodeId` | `string \| null` | internal | Controlled selected node ID |
| `onExecute` | `(nodes, edges) => void` | — | Callback fired when the user runs topological wave playback |
| `readOnly` | `boolean` | `false` | Locks dragging, port wiring, adding, and editing |
| `showMinimap` | `boolean` | `true` | Renders the miniature viewport overview radar |
| `showInspector` | `boolean` | `false` | Opt-in docked node & connection inspector; embeds stay canvas-only by default |
| `height` | `number` | `540` | Viewport canvas height in pixels |
