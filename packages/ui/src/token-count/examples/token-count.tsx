import * as React from "react"

import { TokenCount } from "@kumi/ui/token-count"

const FRAMES = [
  "Summarise the attached report in five bullets.",
  "Summarise the attached report in five bullets. Keep each bullet under twenty words and cite the page number for every claim.",
  "Summarise the attached report in five bullets. Keep each bullet under twenty words and cite the page number for every claim. Flag anything that needs a human decision before the next deploy window opens, and end with a one-line recommendation.",
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the prompt grows through ok → near-limit → over-budget
   every 2.6s so the bar, readout and notice tween along. It pauses on
   hover/focus and hands over for good on the first pointer/key press.
   Reduced motion pins the first frame. */
export function TokenCountExample() {
  const [text, setText] = React.useState(FRAMES[0])
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      setFrame((current) => (current + 1) % FRAMES.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  React.useEffect(() => {
    if (!handedOver) setText(FRAMES[frame])
  }, [frame, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TokenCount
        value={text}
        maxTokens={36}
        label="Prompt"
        onChange={(next) => {
          setHandedOver(true)
          setText(next)
        }}
      />
      <p className="text-sm font-normal text-muted-foreground">
        Estimates use ~4 characters per token. They are for budgeting, not billing.
      </p>
    </div>
  )
}

export default TokenCountExample
