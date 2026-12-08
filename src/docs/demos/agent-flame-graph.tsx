import { AgentFlameGraph } from "@/components/ui/agent-flame-graph"

export default function AgentFlameGraphDemo() {
  return (
    <AgentFlameGraph
      title="Run #A013F — call stack"
      totalDurationMs={186_000}
      totalTokens={48_210}
      totalCost={0.93}
      rows={[
        { label: "Orchestrator · plan & dispatch", start: 0, duration: 1, depth: 0, elapsedMs: 186_000, tokens: 8_210, cost: 0.21 },
        { label: "Researcher · retrieve context", start: 0.02, duration: 0.34, depth: 1, elapsedMs: 63_240, tokens: 12_480, cost: 0.18 },
        { label: "vector.search · 128 chunks", start: 0.04, duration: 0.18, depth: 2, elapsedMs: 33_480, tokens: 5_120, cost: 0.06 },
        { label: "fetch_telemetry · RELAY-0420", start: 0.24, duration: 0.09, depth: 2, elapsedMs: 16_740, tokens: 2_140, cost: 0.03, inline: true, inlines: 3 },
        { label: "Coder · implement patch", start: 0.38, duration: 0.42, depth: 1, elapsedMs: 78_120, tokens: 18_930, cost: 0.34 },
        { label: "edit · relay.ts heartbeat", start: 0.44, duration: 0.26, depth: 2, elapsedMs: 48_360, tokens: 9_640, cost: 0.17 },
        { label: "bun test · relay.test.ts", start: 0.72, duration: 0.06, depth: 2, elapsedMs: 11_160, tokens: 1_830, cost: 0.02, inline: true },
        { label: "Reviewer · check diff", start: 0.82, duration: 0.16, depth: 1, elapsedMs: 29_760, tokens: 5_910, cost: 0.11 },
        { label: "inline-diff · PR #412", start: 0.86, duration: 0.08, depth: 2, elapsedMs: 14_880, tokens: 2_410, cost: 0.04, inlines: 2 },
      ]}
    />
  )
}
