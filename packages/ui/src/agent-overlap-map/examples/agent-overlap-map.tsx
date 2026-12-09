import { AgentOverlapMap } from "@kumi/ui/agent-overlap-map"

export default function AgentOverlapMapDemo() {
  return (
    <AgentOverlapMap
      conflicts={[
        {
          id: "c1",
          resource: "checkout/retry.ts",
          agents: ["Patcher", "Refactor"],
          urgency: "critical",
          summary: "Both branches rewrite backoff cap in lines 40–68.",
        },
        {
          id: "c2",
          resource: "packages/tokens/index.css",
          agents: ["DesignSys", "Docs"],
          urgency: "high",
          summary: "Concurrent updates to root radius variable.",
        },
        {
          id: "c3",
          resource: "README.md",
          agents: ["Docs", "Release"],
          urgency: "low",
          summary: "Changelog bump overlaps install table.",
        },
      ]}
    />
  )
}
