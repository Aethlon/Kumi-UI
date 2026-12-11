import * as React from "react"

import { ConversationListItem } from "@kumi/ui/conversation-list-item"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const ROWS = [
  { id: "mira", title: "Mira Chen", preview: "Final draft is in the shared folder.", time: "09:12", unread: 2 },
  { id: "ops", title: "Ops channel", preview: "08:44 build is green.", time: "08:50", unread: 3 },
]

export default function ConversationListItemExample() {
  const [selectedId, setSelectedId] = React.useState("mira")
  const [read, setRead] = React.useState<Record<string, boolean>>({})
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ROWS.length
    const next = ROWS[indexRef.current]
    setSelectedId(next.id)
    setRead((current) => ({ ...current, [next.id]: true }))
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full max-w-md flex-col gap-1 rounded-2xl border border-border/35 bg-card p-1.5"
    >
      {ROWS.map((row) => (
        <ConversationListItem
          key={row.id}
          title={row.title}
          preview={row.preview}
          time={row.time}
          selected={selectedId === row.id}
          unreadCount={read[row.id] ? 0 : row.unread}
          onSelect={() => {
            loop.handOver()
            setSelectedId(row.id)
            setRead((current) => ({ ...current, [row.id]: true }))
          }}
        />
      ))}
      <span aria-live="polite" className="px-2 pt-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        selected: {selectedId}
      </span>
    </div>
  )
}
