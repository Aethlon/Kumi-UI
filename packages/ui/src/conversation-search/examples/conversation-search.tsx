import * as React from "react"

import { ConversationSearch, type ConversationSearchItem } from "@kumi/ui/conversation-search"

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

const CONVERSATIONS: ConversationSearchItem[] = [
  { id: "c1", title: "Launch planning", preview: "Priya: Cutover is Friday 16:00 UTC", meta: "08:42", unread: 3 },
  { id: "c2", title: "Design review", preview: "Marcus shared the new onboarding mock", meta: "TUE" },
  { id: "c3", title: "Docs helpers", preview: "Agent: staging resets nightly at 03:00 UTC", meta: "07:15", unread: 12 },
]

const QUERIES = ["", "design", "docs"] as const

export function ConversationSearchExample() {
  const [opened, setOpened] = React.useState<string>("No conversation opened yet")
  const [query, setQuery] = React.useState<string>("")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % QUERIES.length
    setQuery(QUERIES[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ConversationSearch
        conversations={CONVERSATIONS}
        query={query}
        onQueryChange={(next) => {
          loop.handOver()
          setQuery(next)
        }}
        onSelect={(conversation) => {
          loop.handOver()
          setOpened(`Opened: ${conversation.title}`)
        }}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {opened}
      </p>
    </div>
  )
}

export default ConversationSearchExample
