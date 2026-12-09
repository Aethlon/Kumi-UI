import { ToolCallCard } from "@kumi/ui/tool-call-card"

export default function ToolCallCardDemo() {
  return (
    <ToolCallCard
      calls={[
        {
          id: "tc1",
          name: "git.diff",
          status: "complete",
          duration: "140ms",
          summary: "3 files changed",
          args: '{ "base": "main", "stat": true }',
          result: "packages/tokens/dark.css | 12 ++--",
        },
        {
          id: "tc2",
          name: "vitest.run",
          status: "error",
          duration: "1.9s",
          summary: "1 suite timed out",
          args: '{ "filter": "agent-inbox" }',
          result: "Error: Worker connection closed after 1900ms",
        },
      ]}
    />
  )
}
