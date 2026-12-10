import * as React from "react"

import { TipsPanel } from "@kumi/ui/tips-panel"

const TIPS = [
  {
    id: "t1",
    title: "Pin retry budget",
    description: "Limit fallback chains to 3 hops to keep p95 under 800 ms.",
    actionLabel: "Apply cap",
  },
  {
    id: "t2",
    title: "Mask secrets",
    description: "Redact tokens before trace spans leave sandbox.",
    actionLabel: "Enable rule",
  },
  {
    id: "t3",
    title: "Cache embeddings",
    description: "Deduplicate repo reads across worker shards.",
    actionLabel: "Turn on",
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function TipsPanelDemo() {
  const [cycle, setCycle] = React.useState(0)
  const panelRef = React.useRef<HTMLDivElement>(null)

  // The loop presses the panel's own buttons, so the demo exercises the real
  // apply → done → reset path instead of faking the state from outside.
  const loop = useLivingLoop(() => {
    const buttons = panelRef.current?.querySelectorAll<HTMLButtonElement>(
      '[data-slot="tips-panel-item"] button',
    )
    const next = Array.from(buttons ?? []).find(
      (button) => button.getAttribute("aria-pressed") !== "true",
    )
    if (next) {
      next.click()
      return
    }
    setCycle((value) => value + 1)
  })

  return (
    <div {...loop} ref={panelRef} className="w-full">
      <TipsPanel key={cycle} tips={TIPS} />
    </div>
  )
}
