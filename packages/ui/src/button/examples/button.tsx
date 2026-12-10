import * as React from "react"

import { ChevronRightIcon } from "@kumi/icons"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"
import { Spinner } from "@kumi/ui/spinner"

type ButtonValues = {
  variant: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"
  size: "default" | "sm" | "lg" | "xs"
  disabled: boolean
  loading: boolean
}

const STAGES = ["default", "secondary", "outline", "ghost"] as const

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

export default function ButtonDemo() {
  const v = useDemoValues<ButtonValues>("button")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  /* A playground variant change takes over from the autoplay loop. */
  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const variant = playgroundTouched ? v.variant : STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="grid justify-items-center gap-3">
      <Button
        variant={variant}
        size={v.size}
        disabled={v.disabled || v.loading}
        onClick={loop.handOver}
      >
        {v.loading ? <Spinner /> : null}
        {v.loading ? "Loading…" : "Button"}
        {!v.loading ? <ChevronRightIcon /> : null}
      </Button>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground"
      >
        {variant.toUpperCase()} / {v.size.toUpperCase()}
        {v.loading ? " / LOADING" : ""}
        {v.disabled ? " / DISABLED" : ""}
      </p>
    </div>
  )
}
