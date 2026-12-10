import * as React from "react"

import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFooter } from "@kumi/ui/layout-footer"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutHeader } from "@kumi/ui/layout-header"

type Variant = "default" | "quiet" | "muted"

const VARIANTS: Variant[] = ["default", "quiet", "muted"]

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

export default function LayoutFrameExample() {
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((value) => value + 1))
  const showFooter = step % 2 === 0
  const variant = VARIANTS[Math.floor(step / 2) % VARIANTS.length]

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...loop}>
      <div className="flex h-64 overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame variant={variant} fillHeight>
          <LayoutHeader title="Workspace" meta="#WS-01" size="sm" />
          <LayoutBody density="comfortable">
            <p className="text-sm font-normal">Mini page composed from layout slots.</p>
            <p className="text-sm font-normal text-muted-foreground">
              LayoutFrame owns no chrome of its own: the header is a page banner, the body is the
              main landmark, and the footer closes the page.
            </p>
          </LayoutBody>
          <div
            data-slot="layout-frame-footer-reveal"
            data-open={showFooter ? "true" : "false"}
            aria-hidden={!showFooter}
            className="grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ gridTemplateRows: showFooter ? "1fr" : "0fr", opacity: showFooter ? 1 : 0 }}
          >
            <div className="min-h-0 overflow-hidden">
              <LayoutFooter size="sm" meta="synced 08:42">
                <span className="text-xs font-normal text-muted-foreground">Page footer strip</span>
              </LayoutFooter>
            </div>
          </div>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | footer {showFooter ? "shown" : "hidden"}
      </p>
    </div>
  )
}
