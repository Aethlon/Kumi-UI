import * as React from "react"

import { MessageSearch, type MessageSearchItem } from "@kumi/ui/message-search"

const MESSAGES: MessageSearchItem[] = [
  { id: "m1", author: "Priya", text: "Cutover is Friday 16:00 UTC — freeze merges from Thursday.", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU; US runs tonight.", meta: "09:01" },
  { id: "m3", author: "You", text: "Can we move the freeze to Wednesday instead?", meta: "09:05" },
  { id: "m4", author: "Agent", text: "Staging resets nightly at 03:00 UTC.", meta: "07:15" },
]

export function MessageSearchExample() {
  const [jumped, setJumped] = React.useState<string>("No message jumped to yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <MessageSearch
        messages={MESSAGES}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default MessageSearchExample
