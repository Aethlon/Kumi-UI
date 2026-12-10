import * as React from "react"

import { MessageToolbar } from "@kumi/ui/message-toolbar"

const TEXT = "The audit trail is attached to the run."

export function MessageToolbarExample() {
  const [status, setStatus] = React.useState("Pick an action")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 shadow-[var(--shadow-surface)]">
        <div className="bg-card px-3.5 py-3">
          <p className="text-sm font-normal text-foreground">{TEXT}</p>
        </div>
        <MessageToolbar
          label="Run 42"
          copyText={TEXT}
          onReply={() => setStatus("Replying to the run note")}
          onCopy={() => setStatus("Copied the run note")}
          onReact={() => setStatus("React opened for the run note")}
          onForward={() => setStatus("Forwarded the run note")}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  )
}

export default MessageToolbarExample
