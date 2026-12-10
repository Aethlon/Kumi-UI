import * as React from "react"

import { MessageActionsBar } from "@kumi/ui/message-actions-bar"
import type { MessageFeedback } from "@kumi/ui/message-actions-bar"

const TEXT = "The migration finished with no conflicts."

export function MessageActionsBarExample() {
  const [status, setStatus] = React.useState("Hover or focus the message")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="group/message flex flex-col gap-2">
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
          <p className="text-sm font-normal text-foreground">{TEXT}</p>
        </div>
        <MessageActionsBar
          text={TEXT}
          onReply={() => setStatus("Replying to this message")}
          onCopy={() => setStatus("Copied to clipboard")}
          onRegenerate={() => setStatus("Regenerating the reply")}
          onFeedback={(feedback: MessageFeedback) => setStatus(`Feedback: ${feedback ?? "cleared"}`)}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  )
}

export default MessageActionsBarExample
