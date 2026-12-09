import { AgentIssueStack } from "@kumi/ui/agent-issue-stack"

export default function AgentIssueStackDemo() {
  return (
    <AgentIssueStack
      issues={[
        {
          id: "iss-1",
          title: "Unbounded retry storm when Redis socket closes cleanly",
          kind: "bug",
          priority: "P0",
          agent: "Patcher",
          pr: "PR #418",
          usersAffected: 1420,
        },
        {
          id: "iss-2",
          title: "Missing CSRF double-submit guard on webhook replay endpoint",
          kind: "security",
          priority: "P1",
          agent: "Security",
          pr: "PR #419",
          usersAffected: 380,
        },
        {
          id: "iss-3",
          title: "N+1 span lookup inflates cold trace query latency by 640 ms",
          kind: "perf",
          priority: "P2",
          agent: "Researcher",
          pr: "PR #421",
          usersAffected: 95,
        },
      ]}
    />
  )
}
