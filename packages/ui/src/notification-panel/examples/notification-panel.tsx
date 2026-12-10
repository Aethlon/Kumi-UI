import * as React from "react"

import { NotificationPanel } from "@kumi/ui/notification-panel"

export default function NotificationPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <NotificationPanel
        onMarkAllRead={() => setLast("all read")}
        onMarkRead={(id) => setLast("read " + id)}
        items={[
          { id: "n1", title: "Deploy finished", description: "EU rollout is live", time: "08:42", unread: true },
          { id: "n2", title: "Maya mentioned you", description: "in Relay 0420 thread", time: "08:17", unread: true },
          { id: "n3", title: "Weekly report ready", time: "YESTERDAY" },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
