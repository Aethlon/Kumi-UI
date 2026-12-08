import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  NotificationStack,
  type NotificationStackItem,
} from "@/components/ui/notification-stack"

const ITEMS: NotificationStackItem[] = [
  {
    id: "deploy",
    title: "Deploy complete",
    body: "AETHLON-02 / REV 2.4.0 is live on the grid.",
  },
  {
    id: "relay",
    title: "Relay offline",
    body: "RELAY-B77C missed two heartbeats. Retry window closing.",
  },
  {
    id: "run",
    title: "Run approved",
    body: "Vector search was approved by the operator.",
  },
  {
    id: "budget",
    title: "Budget at 80%",
    body: "Token budget for this run is nearly spent.",
  },
]

export default function NotificationStackDemo() {
  const [stackKey, setStackKey] = React.useState(0)
  const [lastDismissed, setLastDismissed] = React.useState<string | null>(null)

  return (
    <div className="grid gap-4">
      <NotificationStack
        key={stackKey}
        defaultItems={ITEMS}
        onDismiss={(item) => setLastDismissed(item.title)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setStackKey((k) => k + 1)}>
          Reset stack
        </Button>
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {lastDismissed ? `DISMISSED: ${lastDismissed.toUpperCase()}` : "NOTHING DISMISSED"}
        </p>
      </div>
    </div>
  )
}
