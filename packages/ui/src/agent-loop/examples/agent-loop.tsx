import { AgentLoop } from "@kumi/ui/agent-loop"

export default function AgentLoopDemo() {
  return (
    <AgentLoop
      stages={[
        { id: "plan", label: "Plan", agent: "Planner", status: "done", duration: "1.4s" },
        { id: "build", label: "Build", agent: "Coder", status: "done", duration: "9.2s" },
        { id: "qa", label: "QA", agent: "Tester", status: "done", duration: "4.6s" },
        { id: "review", label: "Review", agent: "Reviewer", status: "running", duration: "2.1s" },
        { id: "sec", label: "Security", agent: "Auditor", status: "pending" },
      ]}
      loops={[
        { from: "qa", to: "build", count: 2, reason: "Typecheck retry" },
        { from: "review", to: "build", count: 1, reason: "Edge-case fix" },
      ]}
    />
  )
}
