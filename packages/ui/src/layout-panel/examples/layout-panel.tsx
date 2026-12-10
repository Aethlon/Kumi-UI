import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutPanel } from "@kumi/ui/layout-panel"
import { CheckCircle, Pulse } from "@phosphor-icons/react"

const VARIANTS = ["default", "quiet", "muted"] as const
type PanelVariant = (typeof VARIANTS)[number]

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

export default function LayoutPanelExample() {
  const [variantIndex, setVariantIndex] = React.useState(0)
  const [runs, setRuns] = React.useState(12)
  const variant: PanelVariant = VARIANTS[variantIndex]
  const loop = useLivingLoop(() =>
    setVariantIndex((current) => (current + 1) % VARIANTS.length),
  )

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Panel variant">
        {VARIANTS.map((value, index) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => setVariantIndex(index)}
            className="min-h-11 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <LayoutFrame>
        <LayoutBody density="comfortable">
          <div className="grid gap-3 sm:grid-cols-2">
            <LayoutPanel
              variant={variant}
              title="Runs today"
              meta={`${runs} total`}
              footerMeta="auto-refresh | 30s"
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
              <p key={runs} className="s02-pop-in text-2xl font-normal tracking-tight">
                {runs}
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Page content panel in normal flow - a padded header row, not an instrument strip.
              </p>
            </LayoutPanel>
            <LayoutPanel
              variant={variant}
              title="Eval health"
              meta="pass | 98%"
              footerMeta="updated 08:42"
            >
              <p className="flex items-center gap-2 text-sm font-normal">
                <CheckCircle size={16} weight="light" className="text-rx-emerald" aria-hidden />
                Nightly eval passed
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Second panel in the page grid; stacks full-width at 390px.
              </p>
            </LayoutPanel>
          </div>
        </LayoutBody>
      </LayoutFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | {runs} runs
      </p>
    </div>
  )
}
