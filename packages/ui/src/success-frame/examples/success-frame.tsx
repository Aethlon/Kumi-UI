import { useEffect, useRef, useState } from "react"

import { SuccessFrame } from "@kumi/ui/success-frame"

type Variant = "default" | "quiet"

const MESSAGES = [
  {
    title: "All done",
    copy: "Your changes are live. The release page is ready to share with the team.",
  },
  {
    title: "Deploy verified",
    copy: "Checks passed across three regions and the relay is serving traffic.",
  },
  {
    title: "Run archived",
    copy: "Logs and artifacts are stored for the next 30 days.",
  },
] as const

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

export default function SuccessFrameDemo() {
  const [variant, setVariant] = useState<Variant>("default")
  const [count, setCount] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const loop = useCalmLoop(() =>
    setMessageIndex((value) => (value + 1) % MESSAGES.length),
  )
  const message = MESSAGES[messageIndex]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <SuccessFrame
        variant={variant}
        title={message.title}
        onAction={() => setCount((value) => value + 1)}
        actionLabel="Continue"
      >
        {message.copy}
      </SuccessFrame>
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "quiet"] as Variant[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground pointer-coarse:min-h-11"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Frame " + variant + " / Continues " + String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
