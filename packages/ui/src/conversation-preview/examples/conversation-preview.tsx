import * as React from "react"

import { ConversationPreview } from "@kumi/ui/conversation-preview"

export default function ConversationPreviewExample() {
  const [unread, setUnread] = React.useState(4)
  const [opened, setOpened] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <ConversationPreview title="Launch room" lastSender="Mira" time="09:12" participantCount={6}
        preview="Final draft is ready — shipping at noon unless anyone objects."
        unreadCount={unread}
        onSelect={() => { setUnread(0); setOpened(true) }} />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{opened ? "opened \u00b7 unread 00" : `unread ${String(unread).padStart(2, "0")}`}</span>
    </div>
  )
}
