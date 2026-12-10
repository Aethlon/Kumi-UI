import * as React from "react"

import { LoadingFrame } from "@kumi/ui/loading-frame"

type Variant = "default" | "quiet"

const SCRIPT = [
  { label: "Loading", title: "Indexing your files" },
  { label: "Embedding", title: "Reading context" },
  { label: "Verifying", title: "Checking sources" },
] as const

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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function LoadingFrameDemo() {
  const [variant, setVariant] = React.useState<Variant>("default")
  const [count, setCount] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((current) => (current + 1) % SCRIPT.length))
  const stage = SCRIPT[step]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <LoadingFrame
        variant={variant}
        label={stage.label}
        title={stage.title}
        onAction={() => setCount((value) => value + 1)}
        actionLabel="Cancel"
      >
        Indexing your files. This usually takes a few seconds; you can keep working while it runs.
      </LoadingFrame>
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "quiet"] as Variant[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-11 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-[background-color,color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:h-7"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Frame " + variant + " / Cancels " + String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
