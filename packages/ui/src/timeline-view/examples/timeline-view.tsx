import { TimelineView } from "@kumi/ui/timeline-view"
import type { TimelineViewEvent } from "@kumi/ui/timeline-view"

const EVENTS: TimelineViewEvent[] = [
  { id: "e1", title: "Deploy started", time: "08:12", description: "Rolling out relay firmware to the canary group.", status: "complete", meta: "Relay #A013F" },
  { id: "e2", title: "Canary healthy", time: "08:31", description: "Error rate flat for ten minutes.", status: "active", meta: "Relay #B77C2" },
  { id: "e3", title: "Full rollout", time: "09:00", description: "All relays promoted once the canary settles.", status: "pending" },
  { id: "e4", title: "Rollback checkpoint", time: "09:15", description: "Previous firmware kept warm for one hour.", status: "pending" },
]

export function TimelineViewExample() {
  return (
    <div className="w-full">
      <TimelineView title="Morning deploy" events={EVENTS} defaultSelectedId="e2" />
    </div>
  )
}

export default TimelineViewExample
