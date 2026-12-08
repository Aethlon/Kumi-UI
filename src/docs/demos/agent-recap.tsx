import { AgentRecap } from "@/components/ui/agent-recap"

export default function AgentRecapDemo() {
  return (
    <AgentRecap
      timeAway="2H 14M"
      activity={[3, 5, 4, 7, 6, 9, 8, 7, 10, 8, 6, 9]}
      needsYou={[
        {
          id: "deploy",
          label: "Approve production deploy of RELAY-0420",
          detail: "RELAY-0420 · 2 FILES",
        },
        {
          id: "purge",
          label: "Confirm purge of 90-day telemetry",
          detail: "RETENTION · 1.2 GB",
        },
      ]}
      failed={[
        {
          id: "checkout",
          label: "Checkout suite timed out at step 3",
          detail: "RUN #4821 · 1 RETRY LEFT",
        },
        {
          id: "index",
          label: "Corpus index stopped at 62%",
          detail: "SCOUT · DISK PRESSURE",
        },
      ]}
      done={[
        { id: "eval", label: "Nightly eval sweep complete", detail: "PASS 94% · 18 MIN" },
        { id: "theme", label: "Token theme migration shipped", detail: "SHIPPED · V2.4.0" },
        { id: "patch", label: "Heartbeat patch applied", detail: "RELAY.TS · +3 −1" },
      ]}
    />
  )
}
