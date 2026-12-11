import * as React from "react"

import { ThinkingBubble } from "@kumi/ui/thinking-bubble"

const PHASES = ["Thinking", "Reading sources", "Drafting reply"]
const LOOP_MS = 2600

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

/* Living example: phases advance on a calm 2.6s loop; hover/focus pauses it,
   and any pointer or key interaction hands the demo over to the user for
   good. Reduced motion pins the first phase with no loop. */
export default function ThinkingBubbleExample() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const loopActive = !paused && !handedOver && !reduceMotion
  const label = PHASES[step % PHASES.length]

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setStep((value) => value + 1), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [loopActive])

  return (
    <div
      data-example="thinking-bubble"
      data-autoplay={
        handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"
      }
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onClick={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <ThinkingBubble
        sender="Assistant"
        avatarLabel="AI"
        label={label}
        paused={paused}
        elapsedLabel={`${String(step).padStart(2, "0")}s`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setHandedOver(true)
            setStep((value) => value + 1)
          }}
          className="w-fit rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 motion-reduce:transition-none"
        >
          Advance phase
        </button>
        <span
          aria-live="polite"
          className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground"
        >
          phase {String((step % PHASES.length) + 1).padStart(2, "0")} / 03
        </span>
      </div>
    </div>
  )
}
