import * as React from "react"

import { ThreadList, type ThreadListThread } from "@kumi/ui/thread-list"

const THREADS: ThreadListThread[] = [
  {
    id: "launch-window",
    author: "Maya Chen",
    text: "Ship the 0.2.0 build tonight so the registry sync lands before the morning standup.",
    time: "09:41",
    replies: [
      {
        author: "Jonas Berg",
        text: "Build is green — typecheck and lint passed on the last commit.",
        time: "09:44",
      },
      {
        author: "Priya Nair",
        text: "I'll hold the release notes until the changelog is merged.",
        time: "09:47",
      },
    ],
  },
  {
    id: "token-scale",
    author: "Priya Nair",
    text: "Raising the root font-size to 112.5% now scales the whole showcase cleanly — no px sizes left.",
    time: "10:03",
    replies: [
      {
        author: "Maya Chen",
        text: "Confirmed on the stage previews. Density feels right at that scale.",
        time: "10:06",
      },
    ],
  },
  {
    id: "new-hire",
    author: "Jonas Berg",
    text: "Sam starts Monday. Pairing schedule is in the team doc if anyone wants a slot.",
    time: "10:18",
  },
]

const EXPANSION_SEQUENCE: string[][] = [
  ["launch-window"],
  ["token-scale"],
  ["launch-window", "token-scale"],
  ["launch-window"],
]

/* Living preview: the expanded thread advances on a calm 2.6s loop. It
   pauses on hover or focus, hands over permanently on the first interaction
   (the reply toggles stay yours), and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ThreadListDemo() {
  const [step, setStep] = React.useState(0)
  const [expandedIds, setExpandedIds] = React.useState<string[]>(
    EXPANSION_SEQUENCE[0] ?? [],
  )
  const loop = useLivingLoop(() => {
    const next = (step + 1) % EXPANSION_SEQUENCE.length
    setStep(next)
    setExpandedIds(EXPANSION_SEQUENCE[next] ?? [])
  })
  const expandedAuthors = THREADS.filter((thread) =>
    expandedIds.includes(thread.id),
  ).map((thread) => thread.author)

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-lg flex-col gap-3">
      <ThreadList threads={THREADS} expandedIds={expandedIds} onExpandedChange={setExpandedIds} />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        expanded: {expandedAuthors.length > 0 ? expandedAuthors.join(", ") : "none"}
      </p>
    </div>
  )
}
