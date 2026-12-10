import * as React from "react"

import { ActivityPanel } from "@kumi/ui/activity-panel"

const ITEMS = [
  { id: "1", kind: "mention" as const, actor: "Maya", action: "mentioned you in Relay 0420", time: "08:42", unread: true, meta: "THREAD / OPS-118" },
  { id: "2", kind: "failure" as const, actor: "Deploy bot", action: "failed the EU rollout", time: "08:17", meta: "BUILD / 4812" },
  { id: "3", kind: "success" as const, actor: "CI", action: "passed all checks", time: "07:58" },
  { id: "4", kind: "event" as const, actor: "Jonas", action: "opened a new relay", time: "07:31" },
]

export default function ActivityPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ActivityPanel items={ITEMS} onItemClick={(item) => setLast(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST OPENED / {last.toUpperCase()}
      </p>
    </div>
  )
}
