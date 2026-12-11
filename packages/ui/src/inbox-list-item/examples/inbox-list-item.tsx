import * as React from "react"

import { InboxListItem } from "@kumi/ui/inbox-list-item"

const ROWS = [
  { id: "mention", title: "Mira Chen", preview: "@you the board refreshed, check it.", time: "09:12", unread: 1, kind: "Mention", pinned: true },
  { id: "ops", title: "Ops channel", preview: "08:44 build is green.", time: "08:50", unread: 0, kind: "Message", pinned: false },
]

export default function InboxListItemExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [read, setRead] = React.useState<Record<string, boolean>>({})
  const [selectedId, setSelectedId] = React.useState("mention")

  // Calm autoplay: selection moves mention → ops → mention every 2.6s
  // (without marking rows read). Pauses on hover/focus, hands over
  // permanently on the first press, and never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      setSelectedId((current) => (current === ROWS[0].id ? ROWS[1].id : ROWS[0].id))
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, selectedId])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-1 rounded-2xl border border-border/35 bg-card p-1.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {ROWS.map((row) => (
        <InboxListItem key={row.id} title={row.title} preview={row.preview} time={row.time} pinned={row.pinned} kindLabel={row.kind}
          selected={selectedId === row.id} unreadCount={read[row.id] ? 0 : row.unread}
          onSelect={() => { setStopped(true); setSelectedId(row.id); setRead((s) => ({ ...s, [row.id]: true })) }} />
      ))}
      <span aria-live="polite" className="px-2 pt-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">selected: {selectedId}</span>
    </div>
  )
}
