import * as React from "react"

import { MessageSearch, type MessageSearchItem } from "@kumi/ui/message-search"

const MESSAGES: MessageSearchItem[] = [
  { id: "m1", author: "Priya", text: "Cutover is Friday 16:00 UTC — freeze merges from Thursday.", meta: "08:42" },
  { id: "m2", author: "Marcus", text: "Backfill finished in EU; US runs tonight.", meta: "09:01" },
  { id: "m3", author: "You", text: "Can we move the freeze to Wednesday instead?", meta: "09:05" },
  { id: "m4", author: "Agent", text: "Staging resets nightly at 03:00 UTC.", meta: "07:15" },
]

const QUERIES = ["", "priya", "freeze", "zzz-no-match"] as const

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
    engaged,
    paused,
    reduced,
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

export function MessageSearchExample() {
  const [query, setQuery] = React.useState("")
  const [jumped, setJumped] = React.useState<string>("No message jumped to yet")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % QUERIES.length
    setQuery(QUERIES[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-xl flex-1 flex-col gap-3">
      <MessageSearch
        messages={MESSAGES}
        query={query}
        onQueryChange={setQuery}
        onJump={(message) => {
          loop.handOver()
          setJumped(`Jumped to: ${message.text}`)
        }}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default MessageSearchExample
