import * as React from "react"

import { BookmarkedMessages, type BookmarkedMessageItem } from "@kumi/ui/bookmarked-messages"

const INITIAL: BookmarkedMessageItem[] = [
  { id: "m1", author: "Agent", text: "The staging database resets nightly at 03:00 UTC.", meta: "07:15" },
  { id: "m2", author: "Priya", text: "Read the RFC before Thursday's design review.", meta: "#C304D" },
]

export function BookmarkedMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <BookmarkedMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnbookmark={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}
