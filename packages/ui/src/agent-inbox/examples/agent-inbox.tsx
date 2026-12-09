import { AgentInbox } from "@kumi/ui/agent-inbox"

export default function AgentInboxDemo() {
  return (
    <AgentInbox
      items={[
        {
          id: "1",
          title: "Deploy RELAY-0420 to production",
          detail: "Atlas wants to restart the relay with the new configuration across us-east workers before shifting live traffic.",
          time: "09:12",
          kind: "approval",
          agent: "Atlas",
        },
        {
          id: "2",
          title: "Which region should Scout scan first?",
          detail: "Two regions are within budget — eu-west (420 ms p95) and us-east (190 ms p95).",
          time: "09:04",
          kind: "question",
          agent: "Scout",
        },
        {
          id: "3",
          title: "Trace ingest failed on worker-7",
          detail: "Relay could not write 312 spans after 3 exponential retries — dead-letter buffer reached 85%.",
          time: "08:57",
          kind: "error",
          agent: "Relay",
        },
        {
          id: "4",
          title: "Purge telemetry older than 90 days",
          detail: "Scout flagged 1.2 GB of cold span archives across three staging buckets.",
          time: "08:41",
          kind: "approval",
          agent: "Planner",
        },
      ]}
    />
  )
}
