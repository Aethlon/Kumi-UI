import * as React from "react"

import { QuickReplies } from "@kumi/ui/quick-replies"
import type { QuickReplyItem } from "@kumi/ui/quick-replies"

export function QuickRepliesExample() {
  const [sent, setSent] = React.useState<string[]>([])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">The refactor is ready to land.</p>
      </div>
      <QuickReplies
        replies={["Yes, ship it", "Show the diff", { id: "later", label: "Hold off" }]}
        onSelect={(reply: QuickReplyItem) => setSent((previous) => [...previous, reply.label])}
      />
      {sent.length > 0 ? (
        <div className="flex flex-col gap-1" aria-live="polite">
          {sent.map((entry, index) => (
            <p key={index} className="text-sm font-normal text-muted-foreground">
              You: {entry}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default QuickRepliesExample
