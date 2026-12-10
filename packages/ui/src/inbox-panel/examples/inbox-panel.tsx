import * as React from "react"

import { InboxPanel } from "@kumi/ui/inbox-panel"

export default function InboxPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <InboxPanel
        onReply={(item) => setLast("reply " + item.id)}
        onArchive={(item) => setLast("archived " + item.id)}
        onMarkRead={(item) => setLast("read " + item.id)}
        items={[
          { id: "t1", sender: "Maya Chen", subject: "Relay 0420 latency", preview: "P95 crept to 38ms overnight.", time: "08:42", unread: true, tag: "Ops" },
          { id: "t2", sender: "Jonas Weber", subject: "EU shard capacity", preview: "We have headroom for one more relay.", time: "07:15", unread: true },
          { id: "t3", sender: "CI Bot", subject: "Build 4812 passed", time: "MON" },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
