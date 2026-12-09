import { AgentInbox } from "@kumi/ui/agent-inbox"

export default function AgentInboxDemo() {
  return (
    <AgentInbox
      title="Orchestrator inbox"
      subtitle="4 background tasks"
      items={[
        {
          id: "1",
          title: "Deploy RELAY-0420 to production",
          detail: "Atlas wants to shift 100% eu-west ingress traffic onto the bounded-backoff worker build.",
          time: "09:12",
          kind: "approval",
          agent: "Atlas",
          steps: ["Built release image #420", "Ran 42 canary checks (100% green)"],
          touches: ["infra/eu-west.tf", "relay/worker.ts"],
        },
        {
          id: "2",
          title: "Which region should Scout scan first?",
          detail: "Two clusters sit within p95 latency budget — eu-west (190 ms) and us-east (220 ms).",
          time: "09:04",
          kind: "question",
          agent: "Scout",
          steps: ["Collected active pod counts", "Estimated $0.08 index sweep"],
        },
        {
          id: "3",
          title: "Trace ingest failed on worker-7",
          detail: "Relay could not flush 312 spans after 3 exponential attempts — dead-letter buffer is at 85%.",
          time: "08:57",
          kind: "error",
          agent: "Relay",
          touches: ["otel/ingestor.ts"],
        },
        {
          id: "4",
          title: "Purge cold telemetry older than 90 days",
          detail: "Scout flagged 1.2 GB of cold span archives eligible for automated cleanup.",
          time: "08:41",
          kind: "approval",
          agent: "Planner",
        },
      ]}
    />
  )
}
