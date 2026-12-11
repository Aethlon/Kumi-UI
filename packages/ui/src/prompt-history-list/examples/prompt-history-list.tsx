import * as React from "react"

import { PromptHistoryList, type PromptHistoryItem } from "@kumi/ui/prompt-history-list"

/* Living preview: rows leave one by one on a calm 2.6s beat, then the full
   history streams back in, pause on hover/focus, hand over permanently on
   first interaction, static under prefers-reduced-motion. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

const INITIAL: PromptHistoryItem[] = [
  { id: "p1", text: "Summarize the launch risks in three bullets", meta: "09:14", source: "Launch plan" },
  { id: "p2", text: "Rewrite this paragraph for a non-technical reader", meta: "08:57", source: "Blog draft" },
  { id: "p3", text: "What changed in the API between v1 and v2?", meta: "YESTERDAY", source: "Docs chat" },
]

export function PromptHistoryListExample() {
  const [items, setItems] = React.useState(INITIAL)
  const [reused, setReused] = React.useState<string>("Nothing reused yet")
  const loop = useLivingLoop(() =>
    setItems((current) => {
      if (current.length === 0) return INITIAL
      return current.slice(0, -1)
    }),
  )

  return (
    <div {...loop} className="flex w-full max-w-xl flex-col gap-3">
      <PromptHistoryList
        label="Recent prompts"
        items={items}
        onReuse={(item) => setReused(`Reused: ${item.text}`)}
        onRemove={(item) => setItems((current) => current.filter((entry) => entry.id !== item.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {reused}
      </p>
    </div>
  )
}

export default PromptHistoryListExample
