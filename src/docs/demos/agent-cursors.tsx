import { AgentCursors } from "@/components/ui/agent-cursors"

export default function AgentCursorsDemo() {
  return (
    <AgentCursors
      title="RELAY-0420 · Postmortem draft"
      text={`Latency on checkout spiked to 1.8s at 08:41 UTC after the retry policy shipped without a backoff cap. The orchestrator routed run #A013F to the researcher first, who traced the storm to a tight retry loop in checkout/retry.ts.

The coder's patch caps backoff at two seconds with jitter and adds a circuit breaker after five consecutive failures. Reviewer sign-off is still pending on the rollback note, which needs to land before this ships to production.`}
      cursors={[
        {
          name: "Researcher",
          x: 14,
          y: 20,
          comment: "Trace matches the 08:41 spike in RELAY-0420 — see telemetry/export.csv.",
        },
        {
          name: "Coder",
          x: 52,
          y: 48,
          comment: "Backoff cap landed in checkout/retry.ts. Tests green on run #A013F.",
        },
        {
          name: "Reviewer",
          x: 72,
          y: 12,
          comment: "Needs a rollback note before this ships.",
        },
      ]}
    />
  )
}
