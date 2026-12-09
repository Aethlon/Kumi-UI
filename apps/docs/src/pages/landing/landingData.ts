import type { AgentPlanStep } from "@kumi/ui/agent-plan"
import type { ApprovalGateItem } from "@kumi/ui/approval-gates"
import type { LatencyBucket } from "@kumi/ui/latency-range"
import type { NodeCanvasEdge, NodeCanvasNode } from "@kumi/ui/node-canvas"

export const GITHUB_REPO_URL = "https://github.com/Aethlon/Kumi-UI"
export const GITHUB_ISSUES_URL = "https://github.com/Aethlon/Kumi-UI/issues/new"

export const LANDING_PRINCIPLES = [
  {
    code: "01",
    title: "Obsidian & telemetry",
    detail:
      "Ash-black surface ladder (#09090b -> #141416 -> #f4f4f5) paired with purposeful blue, emerald, amber, and rose signals.",
  },
  {
    code: "02",
    title: "Agent-native primitives",
    detail:
      "Streaming checkpoints, approval gates, tool waterfalls, and pan/zoom node graphs built as composable parts.",
  },
  {
    code: "03",
    title: "Eased tween motion",
    detail:
      "Three calibrated cubic-bezier curves with zero spring physics and full prefers-reduced-motion compliance.",
  },
  {
    code: "04",
    title: "Copy-safe portability",
    detail:
      "Strict Base UI primitives, tabular OpenMono figures, sharp 8px radii, and dynamic root rem typography.",
  },
] as const

export const HERO_WORKFLOW_NODES: NodeCanvasNode[] = [
  {
    id: "h-trg",
    kind: "trigger",
    title: "Webhook trigger",
    subtitle: "POST /events/incident",
    x: 24,
    y: 96,
    status: "done",
    durationMs: 12,
    config: { source: "alert-router", auth: "ed25519" },
  },
  {
    id: "h-llm",
    kind: "llm",
    title: "Root cause agent",
    subtitle: "kumi-4.5-sonnet",
    x: 296,
    y: 36,
    status: "running",
    durationMs: 380,
    tokens: 1420,
    config: { temperature: "0.1", stream: "true" },
  },
  {
    id: "h-tool",
    kind: "tool",
    title: "Fetch trace spans",
    subtitle: "telemetry.query_spans",
    x: 296,
    y: 172,
    status: "done",
    durationMs: 145,
    config: { window: "15m", limit: "250" },
  },
  {
    id: "h-gate",
    kind: "human",
    title: "Rollout sign-off",
    subtitle: "Operator gate",
    x: 568,
    y: 96,
    status: "waiting",
    config: { required: "1 reviewer" },
  },
]

export const HERO_WORKFLOW_EDGES: NodeCanvasEdge[] = [
  { id: "he-1", source: "h-trg", target: "h-llm" },
  { id: "he-2", source: "h-trg", target: "h-tool" },
  { id: "he-3", source: "h-llm", target: "h-gate" },
  { id: "he-4", source: "h-tool", target: "h-gate" },
]

export const SPOTLIGHT_NODES: NodeCanvasNode[] = [
  {
    id: "sp-in",
    kind: "trigger",
    title: "Alert webhook",
    subtitle: "RELAY-0420 spike",
    x: 32,
    y: 136,
    status: "done",
    durationMs: 11,
    config: { channel: "eu-west-1", protocol: "http/json" },
    outputPreview: '{"service":"checkout-edge","p95_ms":1420}',
  },
  {
    id: "sp-classify",
    kind: "llm",
    title: "Triage classifier",
    subtitle: "kumi-4.5-sonnet",
    x: 304,
    y: 136,
    status: "done",
    durationMs: 390,
    tokens: 940,
    config: { maxTokens: "1024", jsonSchema: "TriagePlan" },
    outputPreview: '{"hypothesis":"unbounded retry storm","confidence":0.92}',
  },
  {
    id: "sp-if",
    kind: "condition",
    title: "Confidence >= 0.85",
    subtitle: "Autonomy branch",
    x: 576,
    y: 136,
    status: "done",
    durationMs: 4,
    config: { expression: "output.confidence >= 0.85" },
  },
  {
    id: "sp-patch",
    kind: "tool",
    title: "Cap backoff jitter",
    subtitle: "git.apply_patch",
    x: 864,
    y: 44,
    status: "running",
    durationMs: 512,
    config: { file: "retry.ts", maxAttempts: "5" },
  },
  {
    id: "sp-human",
    kind: "human",
    title: "Human escalation",
    subtitle: "Operator review",
    x: 864,
    y: 232,
    status: "waiting",
    config: { channel: "#sre-approvals" },
  },
  {
    id: "sp-deploy",
    kind: "output",
    title: "Canary rollout",
    subtitle: "10% edge traffic",
    x: 1152,
    y: 136,
    status: "idle",
    config: { target: "eu-west-canary" },
  },
]

export const SPOTLIGHT_EDGES: NodeCanvasEdge[] = [
  { id: "se-1", source: "sp-in", target: "sp-classify" },
  { id: "se-2", source: "sp-classify", target: "sp-if" },
  { id: "se-3", source: "sp-if", target: "sp-patch", sourcePort: "true", label: "true" },
  { id: "se-4", source: "sp-if", target: "sp-human", sourcePort: "false", label: "false" },
  { id: "se-5", source: "sp-patch", target: "sp-deploy" },
  { id: "se-6", source: "sp-human", target: "sp-deploy" },
]

export const HERO_APPROVAL_GATES: ApprovalGateItem[] = [
  {
    id: "g-1",
    tool: "git.apply_patch",
    action: "Cap exponential retry backoff at 2s",
    args: '{"file":"src/checkout/retry.ts","maxRetries":5}',
    agent: "Patcher",
    risk: "medium",
    holdsSteps: 2,
    beforeThis: ["Confirmed unbounded retry loop across eu-west gateways", "Verified patch with 42/42 tests"],
    touches: ["src/checkout/retry.ts", "tests/retry.test.ts"],
  },
  {
    id: "g-2",
    tool: "deploy.canary",
    action: "Promote build #4821 to 10% ingress",
    args: '{"region":"eu-west-1","percent":10}',
    agent: "Relay",
    risk: "high",
    holdsSteps: 1,
    beforeThis: ["Build #4821 SHA verified cleanly"],
    touches: ["infra/eu-west-canary.yaml"],
  },
]

export const HERO_LATENCY_BUCKETS: LatencyBucket[] = [
  { hour: "09:00", p50: 140, p95: 380 },
  { hour: "10:00", p50: 165, p95: 440 },
  { hour: "11:00", p50: 210, p95: 980 },
  { hour: "12:00", p50: 185, p95: 620 },
  { hour: "13:00", p50: 152, p95: 410 },
  { hour: "14:00", p50: 138, p95: 340 },
]

export const BENTO_PLAN_STEPS: AgentPlanStep[] = [
  { id: "bp-1", title: "Index workspace dependencies", status: "done", elapsed: "0.4s", tool: "fs.scan" },
  { id: "bp-2", title: "Synthesize monochrome tokens", status: "done", elapsed: "0.9s", tool: "tokens.build" },
  { id: "bp-3", title: "Execute workflow graph wave", status: "running", tool: "canvas.run" },
  { id: "bp-4", title: "Publish registry bundles", status: "pending", tool: "shadcn.build" },
]

export type PackageManager = "npm" | "pnpm" | "bun"

export const PACKAGE_MANAGERS: { value: PackageManager; label: string; command: string }[] = [
  { value: "npm", label: "npm", command: "npm i @kumi/ui" },
  { value: "pnpm", label: "pnpm", command: "pnpm add @kumi/ui" },
  { value: "bun", label: "bun", command: "bun add @kumi/ui" },
]

export const QUICKSTART_CODE = `import "@kumi/ui/styles.css"
import { ThemeProvider } from "@kumi/ui/theme"
import { NodeCanvas } from "@kumi/ui/node-canvas"
import { ApprovalGates } from "@kumi/ui/approval-gates"

export function AgentConsole({ nodes, edges, gates }) {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <NodeCanvas defaultNodes={nodes} defaultEdges={edges} height={520} />
        <ApprovalGates gates={gates} />
      </div>
    </ThemeProvider>
  )
}`

export const HERO_CITED_TEXT =
  "Relays send a heartbeat every 30 seconds, and two consecutive misses mark a relay offline[1]. Last-seen timestamps let operators flag stale links[2] while backoff stops after five attempts[3]."

export const HERO_CITED_SOURCES = [
  {
    title: "Relay telemetry handbook",
    host: "docs.kumi.example",
    snippet:
      "Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline and alert on-call.",
    url: "https://example.com/telemetry",
  },
  {
    title: "Fleet connection guide",
    host: "docs.kumi.example",
    snippet:
      "Last-seen timestamps are indexed at ingest so the dashboard spots stale connections immediately.",
    url: "https://example.com/fleet-connections",
  },
  {
    title: "Retry policy reference",
    host: "handbook.example.com",
    snippet:
      "Reconnect attempts back off exponentially and halt after five attempts before surfacing an error.",
    url: "https://example.com/retry-policy",
  },
]

export const TOKEN_SPECIMENS = [
  { token: "--background", label: "Abyss surface", value: "#09090B" },
  { token: "--card", label: "Ash elevated", value: "#141416" },
  { token: "--foreground", label: "Silver ink", value: "#F4F4F5" },
  { token: "--brand", label: "Sky live", value: "#3B82F6" },
  { token: "--rx-emerald", label: "Healthy pass", value: "#34D399" },
  { token: "--rx-amber", label: "Approval gate", value: "#FBBF24" },
  { token: "--rx-rose", label: "Failed halt", value: "#FB7185" },
] as const

export const LANDING_FEATURED_CATEGORIES = [
  "Agents",
  "Intelligence",
  "Developer",
  "Conversation",
  "Forms",
  "Core",
] as const
