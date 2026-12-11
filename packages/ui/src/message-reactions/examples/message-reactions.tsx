import * as React from "react"

import { MessageReactions } from "@kumi/ui/message-reactions"
import type { MessageReaction } from "@kumi/ui/message-reactions"

const INITIAL: MessageReaction[] = [
  { id: "like", emoji: "\u{1F44D}", label: "thumbs up", count: 3 },
  { id: "heart", emoji: "\u2764\uFE0F", label: "heart", count: 1, active: true },
  { id: "celebrate", emoji: "\u{1F389}", label: "celebrate", count: 2 },
]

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

export function MessageReactionsExample() {
  const [reactions, setReactions] = React.useState(INITIAL)
  const indexRef = React.useRef(0)

  function applyToggle(id: string, nextActive: boolean) {
    setReactions((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? { ...entry, active: nextActive, count: Math.max(0, entry.count + (nextActive ? 1 : -1)) }
          : entry
      )
    )
  }

  const loop = useLivingLoop(() => {
    const target = INITIAL[indexRef.current % INITIAL.length]
    indexRef.current += 1
    const current = reactions.find((entry) => entry.id === target.id)
    applyToggle(target.id, !(current?.active ?? false))
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">Release notes are published.</p>
      </div>
      <MessageReactions
        reactions={reactions}
        onToggle={(reaction, nextActive) => applyToggle(reaction.id, nextActive)}
      />
    </div>
  )
}

export default MessageReactionsExample
