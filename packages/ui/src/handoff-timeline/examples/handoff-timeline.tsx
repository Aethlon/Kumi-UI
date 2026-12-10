import { HandoffTimeline } from "@kumi/ui/handoff-timeline"

export default function HandoffTimelineDemo() {
  return (
    <HandoffTimeline
      title="Checkout refactor handoffs"
      events={[
        {
          id: "h1",
          from: "Atlas",
          to: "Scout",
          time: "09:12",
          state: "accepted",
          summary: "Initial plan and file map handed over.",
        },
        {
          id: "h2",
          from: "Scout",
          to: "Relay",
          time: "09:41",
          state: "accepted",
          summary: "Three files migrated; payment step flagged for review.",
        },
        {
          id: "h3",
          from: "Relay",
          to: "Atlas",
          time: "10:03",
          state: "pending",
          summary: "Waiting on a second look at the payment step.",
        },
      ]}
    />
  )
}
