import * as React from "react"

import { ConversationListItem } from "@kumi/ui/conversation-list-item"

const ROWS = [
  { id: "mira", title: "Mira Chen", preview: "Final draft is in the shared folder.", time: "09:12", unread: 2 },
  { id: "ops", title: "Ops channel", preview: "08:44 build is green.", time: "08:50", unread: 0 },
]

export default function ConversationListItemExample() {
  const [selectedId, setSelectedId] = React.useState("mira")
  const [read, setRead] = React.useState<Record<string, boolean>>({})
  return (
    <div className="flex w-full max-w-md flex-col gap-1 rounded-2xl border border-border/35 bg-card p-1.5">
      {ROWS.map((row) => (
        <ConversationListItem key={row.id} title={row.title} preview={row.preview} time={row.time}
          selected={selectedId === row.id} unreadCount={read[row.id] ? 0 : row.unread}
          onSelect={() => { setSelectedId(row.id); setRead((s) => ({ ...s, [row.id]: true })) }} />
      ))}
      <span aria-live="polite" className="px-2 pt-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">selected: {selectedId}</span>
    </div>
  )
}
