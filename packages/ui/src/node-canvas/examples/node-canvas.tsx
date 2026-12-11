import * as React from "react"

import { NodeCanvas, type NodeCanvasEdge, type NodeCanvasNode } from "@kumi/ui/node-canvas"

const WORKFLOW_NODES: NodeCanvasNode[] = [
  {
    id: "n-trigger",
    kind: "trigger",
    title: "Incident webhook",
    subtitle: "POST /v1/alerts",
    x: 40,
    y: 140,
    status: "done",
    durationMs: 14,
    config: { source: "PagerDuty", signature: "hmac-sha256" },
    outputPreview: '{"incidentId":"RELAY-0420","severity":"p1"}',
  },
  {
    id: "n-classifier",
    kind: "llm",
    title: "Triage classifier",
    subtitle: "kumi-4.5-sonnet",
    x: 320,
    y: 140,
    status: "done",
    durationMs: 410,
    tokens: 1280,
    config: { temperature: "0.1", schema: "TriageVerdict" },
    outputPreview: '{"route":"auto-patch","confidence":0.93}',
  },
  {
    id: "n-branch",
    kind: "condition",
    title: "Confidence gate",
    subtitle: "confidence >= 0.85",
    x: 600,
    y: 140,
    status: "done",
    durationMs: 4,
    config: { threshold: "0.85" },
  },
  {
    id: "n-tool",
    kind: "tool",
    title: "Patch retry loop",
    subtitle: "git.apply_patch",
    x: 890,
    y: 48,
    status: "running",
    durationMs: 620,
    config: { repo: "aethlon/checkout", backoffCap: "2000ms" },
  },
  {
    id: "n-human",
    kind: "human",
    title: "Operator sign-off",
    subtitle: "Slack #ops-gates",
    x: 890,
    y: 236,
    status: "waiting",
    config: { reviewers: "@oncall-sre", sla: "15m" },
  },
  {
    id: "n-ship",
    kind: "output",
    title: "Deploy canary",
    subtitle: "eu-west-1 · 10%",
    x: 1180,
    y: 140,
    status: "idle",
    config: { target: "prod-canary" },
  },
]

const WORKFLOW_EDGES: NodeCanvasEdge[] = [
  { id: "e1", source: "n-trigger", target: "n-classifier" },
  { id: "e2", source: "n-classifier", target: "n-branch" },
  { id: "e3", source: "n-branch", target: "n-tool", sourcePort: "true", label: "true" },
  { id: "e4", source: "n-branch", target: "n-human", sourcePort: "false", label: "false" },
  { id: "e5", source: "n-tool", target: "n-ship" },
  { id: "e6", source: "n-human", target: "n-ship" },
]

const NODE_IDS = WORKFLOW_NODES.map((node) => node.id)
const LOOP_MS = 4680

/* Living demo loop: walks the selection across the graph every 4.68s so the
   inspector follows. Hover/focus pauses it, any canvas action hands over for
   good, and reduced motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function NodeCanvasDemo() {
  const [selected, setSelected] = React.useState<string | null>(NODE_IDS[0] ?? null)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSelected((current) => {
      const index = current ? NODE_IDS.indexOf(current) : -1
      return NODE_IDS[(index + 1) % NODE_IDS.length] ?? null
    }),
  )

  return (
    <div className="w-full" {...pauseProps}>
      <NodeCanvas
        title="RELAY-0420 Autonomous Runbook"
        subtitle="Drag nodes, pan the grid, wire output → input ports, or execute wave simulation"
        defaultNodes={WORKFLOW_NODES}
        defaultEdges={WORKFLOW_EDGES}
        selectedNodeId={selected}
        showInspector
        onSelectNode={(id) => {
          handOver()
          setSelected(id)
        }}
        height={480}
      />
    </div>
  )
}
