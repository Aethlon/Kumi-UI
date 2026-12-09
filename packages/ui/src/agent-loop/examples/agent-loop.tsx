import { AgentLoop } from "@kumi/ui/agent-loop"

export default function AgentLoopDemo() {
  return (
    <AgentLoop
      title="Agent feedback loop"
      subtitle="Build, verify & harden pipeline"
      stages={[
        { id: "plan", label: "Plan", agent: "Planner", status: "done", duration: "1.4s", note: "Scoped 4 modified modules" },
        { id: "build", label: "Build", agent: "Coder", status: "done", duration: "9.2s", note: "Applied retry cap in retry.ts" },
        { id: "qa", label: "QA", agent: "Tester", status: "done", duration: "4.6s", note: "42/42 specs green" },
        { id: "review", label: "Review", agent: "Reviewer", status: "running", duration: "2.1s", note: "Checking API backwards compat" },
        { id: "sec", label: "Security", agent: "Auditor", status: "pending", note: "Queued after review pass" },
      ]}
      loops={[
        { from: "qa", to: "build", count: 2, reason: "checks failed" },
        { from: "review", to: "build", count: 1, reason: "edge case" },
      ]}
      artifacts={["retry.ts", "retry.test.ts", "audit-trace.json"]}
    />
  )
}
