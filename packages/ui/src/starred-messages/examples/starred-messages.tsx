import * as React from "react"

import { StarredMessages, type StarredMessageItem } from "@kumi/ui/starred-messages"

const INITIAL: StarredMessageItem[] = [
  { id: "m1", author: "Priya", text: "The winning pricing line is option B — locking it in.", meta: "11:02" },
  { id: "m2", author: "You", text: "Reminder: ask Legal about the DPA clause before signing.", meta: "#B221C" },
]

export function StarredMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <StarredMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnstar={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}
