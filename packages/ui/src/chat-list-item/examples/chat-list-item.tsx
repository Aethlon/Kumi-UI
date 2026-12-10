import * as React from "react"

import { ChatListItem } from "@kumi/ui/chat-list-item"

export default function ChatListItemExample() {
  const [read, setRead] = React.useState(false)
  const [typing, setTyping] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-1 rounded-2xl border border-border/35 bg-card p-1.5">
      <ChatListItem title="Mira Chen" time="09:12" presence="online" previewSender="Mira"
        preview="Final draft is ready." unreadCount={read ? 0 : 3}
        typingLabel={typing ? "Mira is typing" : undefined}
        onSelect={() => setRead(true)} />
      <div className="flex items-center gap-2 px-2 pt-1">
        <button type="button" onClick={() => setTyping((v) => !v)}
          className="rounded-lg border border-border/35 bg-background px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">
          {typing ? "Stop typing" : "Simulate typing"}
        </button>
        <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{read ? "read" : "unread 03"}</span>
      </div>
    </div>
  )
}
