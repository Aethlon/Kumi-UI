import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FramePanel } from "@kumi/ui/frame-panel"
import { CheckCircle, Pulse } from "@phosphor-icons/react"

const VARIANTS = ["default", "quiet", "muted"] as const
type Variant = (typeof VARIANTS)[number]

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

export default function FramePanelExample() {
  const [stage, setStage] = React.useState(0)
  const [runs, setRuns] = React.useState(12)
  const loop = useLivingLoop(() => {
    setStage((current) => (current + 1) % VARIANTS.length)
    setRuns((value) => (value >= 14 ? 12 : value + 1))
  })
  const variant: Variant = VARIANTS[stage]

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <FramePanel
          variant={variant}
          title="Runs today"
          meta={`${runs} total`}
          footerMeta="auto-refresh · 30s"
          footer={
            <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <Pulse size={14} weight="light" aria-hidden />
              Live
            </span>
          }
          actions={
            <Button
              type="button"
              size="sm"
              variant="secondary"
              aria-label="Record run"
              onClick={() => setRuns((value) => value + 1)}
              className="min-h-11 sm:min-h-7"
            >
              Record
            </Button>
          }
        >
          <p key={runs} className="text-2xl font-normal tracking-tight motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none">
            {runs}
          </p>
          <p className="text-sm font-normal text-muted-foreground">
            Instrument panel inside a grid — the unit `FrameLayout` frames hold.
          </p>
        </FramePanel>
        <FramePanel
          variant={variant}
          title="Eval health"
          meta="pass · 98%"
          footerMeta="updated 08:42"
        >
          <p className="flex items-center gap-2 text-sm font-normal">
            <CheckCircle size={16} weight="light" className="text-rx-emerald" aria-hidden />
            Nightly eval passed
          </p>
          <p className="text-sm font-normal text-muted-foreground">
            Second panel in the same row; stacks full-width at 390px.
          </p>
        </FramePanel>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Variant {variant} · {runs} runs
      </p>
    </div>
  )
}
