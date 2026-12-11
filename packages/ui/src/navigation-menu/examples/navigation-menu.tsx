import * as React from "react"

import { NavigationMenu } from "@kumi/ui/navigation-menu"

const ITEMS = [
  {
    label: "Platform",
    links: [
      { label: "Relays", description: "Live fleet and health" },
      { label: "Runs", description: "Agent executions in flight" },
      { label: "Agents", description: "Planner, reviewer and workers" },
      { label: "Usage", description: "Tokens and spend by workspace" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", description: "What Kumi is building" },
      { label: "Changelog", description: "Recent releases to the grid" },
    ],
  },
]

const STEPS: Array<number | null> = [0, 1, null]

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

export default function NavigationMenuDemo() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)
  const loop = useLivingLoop(() => {
    setOpenIndex((value) => {
      const index = STEPS.indexOf(value)
      return STEPS[(index + 1) % STEPS.length]
    })
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl pb-40">
      <NavigationMenu items={ITEMS} openIndex={openIndex} onOpenIndexChange={setOpenIndex} />
    </div>
  )
}
