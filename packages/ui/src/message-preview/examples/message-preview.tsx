import * as React from "react"

import { MessagePreview } from "@kumi/ui/message-preview"

export default function MessagePreviewExample() {
  const [state, setState] = React.useState<"sent" | "delivered" | "read">("delivered")
  const [unread, setUnread] = React.useState(2)
  function advance() {
    setUnread(0)
    setState((cur) => (cur === "sent" ? "delivered" : cur === "delivered" ? "read" : "sent"))
  }
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <MessagePreview sender="Mira" preview="Final draft is in the shared folder." time="09:12"
        readState={state} hasAttachment unreadCount={unread} onSelect={advance} />
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{state} \u00b7 unread {String(unread).padStart(2, "0")}</span>
    </div>
  )
}
