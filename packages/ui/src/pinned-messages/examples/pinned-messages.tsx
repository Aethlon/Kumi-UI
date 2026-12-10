import * as React from "react"

import { PinnedMessages, type PinnedMessageItem } from "@kumi/ui/pinned-messages"

const INITIAL: PinnedMessageItem[] = [
  { id: "m1", author: "Priya", text: "Cutover is Friday 16:00 UTC — freeze merges from Thursday.", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU; US runs tonight.", meta: "#A013F" },
]

export function PinnedMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PinnedMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnpin={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default PinnedMessagesExample
