import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ChannelDivider } from "@kumi/ui/channel-divider"

export default function ChannelDividerExample() {
  const [joined, setJoined] = React.useState(false)
  const [unread, setUnread] = React.useState(2)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Channel divider options">
        <Button type="button" size="sm" variant="secondary" aria-pressed={joined} className="min-h-9 sm:min-h-7" onClick={() => setJoined((j) => !j)}>
          {joined ? "Leave" : "Join"}
        </Button>
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setUnread((u) => u + 1)}>
          Add unread
        </Button>
      </div>
      <ChannelDivider
        label="design-crit"
        topic="Daily crits at 10:00"
        memberCount={48}
        unreadCount={unread}
        actionLabel={joined ? "Joined" : "Join"}
        onAction={() => {
          setJoined((j) => !j)
          setUnread(0)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {joined ? "Joined" : "Not joined"} - {unread} unread
      </p>
    </div>
  )
}
