import * as React from "react"
import { ArrowClockwiseIcon as ArrowClockwise } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { WidgetCard } from "@kumi/ui/widget-card"

const STEPS = [
  { value: "42,180", detail: "18,240 in · 11,940 out", footer: "Across 128 runs on the live grid." },
  { value: "43,905", detail: "19,020 in · 12,410 out", footer: "Across 131 runs on the live grid." },
  { value: "44,120", detail: "19,480 in · 12,640 out", footer: "Across 133 runs on the live grid." },
] as const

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
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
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

export default function WidgetCardDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setIndex((current) => (current + 1) % STEPS.length),
  )
  const step = STEPS[index % STEPS.length] ?? STEPS[0]

  return (
    <div {...loop.loopProps}>
      <WidgetCard
        title="Tokens today"
        action={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Refresh tokens"
            className="min-h-11 min-w-11 shrink-0 sm:min-h-9 sm:min-w-9"
            onClick={() => setIndex((current) => (current + 1) % STEPS.length)}
          >
            <ArrowClockwise size={16} weight="light" aria-hidden />
          </Button>
        }
        footer={
          <p key={step?.footer} className="s02-overlay-in text-sm font-normal text-muted-foreground">
            {step?.footer}
          </p>
        }
      >
        <p className="font-dotmatrix text-2xl text-foreground">
          <span key={step?.value} className="s02-overlay-in inline-block">
            {step?.value}
          </span>
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          <span key={step?.detail} className="s02-overlay-in inline-block">
            {step?.detail}
          </span>
        </p>
      </WidgetCard>
    </div>
  )
}
