import { AgentInbox } from "@/components/ui/agent-inbox"

export default function AgentInboxDemo() {
  return (
    <AgentInbox
      items={[
        {
          id: "1",
          title: "Deploy RELAY-0420 to production",
          detail: "Atlas wants to restart the relay with the new configuration.",
          time: "09:12",
          kind: "approval",
        },
        {
          id: "2",
          title: "Which region should Scout scan first?",
          detail: "Two regions are within budget — eu-west and us-east.",
          time: "09:04",
          kind: "question",
        },
        {
          id: "3",
          title: "Trace ingest failed on worker-7",
          detail: "Relay could not write 312 spans — retry exhausted.",
          time: "08:57",
          kind: "error",
        },
        {
          id: "4",
          title: "Purge telemetry older than 90 days",
          detail: "Scout flagged 1.2 GB across three buckets.",
          time: "08:41",
          kind: "approval",
        },
      ]}
    />
  )
}
