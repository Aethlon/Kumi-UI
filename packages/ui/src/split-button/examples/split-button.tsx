import { useEffect, useRef, useState } from "react"

import { SplitButton } from "@kumi/ui/split-button"

const VARIANTS = ["default", "secondary", "outline"] as const
type SplitVariant = (typeof VARIANTS)[number]

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function SplitButtonDemo() {
  const [variantIndex, setVariantIndex] = useState(0)
  const [lastAction, setLastAction] = useState("None")
  const loop = useCalmLoop(() =>
    setVariantIndex((current) => (current + 1) % VARIANTS.length),
  )
  const variant: SplitVariant = VARIANTS[variantIndex]

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col items-start gap-3">
      <SplitButton
        label="Deploy relay"
        variant={variant}
        items={[
          { label: "Deploy to staging", onSelect: () => setLastAction("Deploy to staging") },
          {
            label: "Deploy without checks",
            onSelect: () => setLastAction("Deploy without checks"),
          },
          { label: "Delete relay", destructive: true, onSelect: () => setLastAction("Delete relay") },
        ]}
      />
      <span
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant / {variant} - last / {lastAction}
      </span>
    </div>
  )
}
