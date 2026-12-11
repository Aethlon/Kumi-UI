import * as React from "react"

import {
  CollaborationStream,
  type CollaborationMessage,
} from "@kumi/ui/collaboration-stream"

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

const INITIAL_MESSAGES: CollaborationMessage[] = [
  {
    id: "m1",
    from: "Researcher",
    to: "Planner",
    text: "Found three pricing pages using the old token scale. Sharing the audit list now.",
    files: ["pricing-audit.md"],
  },
  {
    id: "m2",
    from: "Planner",
    to: "Builder",
    text: "Handing off the settings refactor — panels consolidated, tokens mapped. Please wire the theme toggle next.",
    kind: "handoff",
    files: ["settings-plan.md", "token-map.json"],
  },
  {
    id: "m3",
    from: "Builder",
    to: "Reviewer",
    text: "Theme toggle is wired and persisted. Can you check the light-mode contrast on the muted rows?",
    kind: "question",
  },
]

const SCRIPT: CollaborationMessage[] = [
  {
    id: "s1",
    from: "Reviewer",
    to: "Builder",
    text: "Contrast passes at 4.6:1. One nit: the active tab ring is clipped at small widths.",
  },
  {
    id: "s2",
    from: "Builder",
    to: "Researcher",
    text: "Clipped ring fixed — the header now reserves 44px for targets. Re-checking the narrow layout.",
    kind: "handoff",
    files: ["header-fix.diff"],
  },
  {
    id: "s3",
    from: "Researcher",
    to: "Planner",
    text: "Narrow layout verified at 390px. Can we lock the token scale and close the audit?",
    kind: "question",
  },
]

export default function CollaborationStreamDemo() {
  const [messages, setMessages] = React.useState(INITIAL_MESSAGES)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const next = SCRIPT[stepRef.current % SCRIPT.length]
    stepRef.current += 1
    setMessages((current) => [...current.slice(-4), next])
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <CollaborationStream
        messages={messages}
        onSend={(text) => {
          loop.handOver()
          setMessages((current) => [
            ...current,
            { id: `m-${current.length + 1}`, from: "You", to: "Researcher", text },
          ])
        }}
      />
    </div>
  )
}
