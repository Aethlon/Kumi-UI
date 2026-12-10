import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutSection } from "@kumi/ui/layout-section"
import { cn } from "@kumi/utils"
import { CaretDown, CaretUp } from "@phosphor-icons/react"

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

export default function LayoutSectionExample() {
  const [open, setOpen] = React.useState(true)
  const [divided, setDivided] = React.useState(true)
  const loop = useLivingLoop(() => setDivided((value) => !value))

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Section options">
        <Button
          type="button"
          size="sm"
          variant={divided ? "default" : "secondary"}
          aria-pressed={divided}
          onClick={() => setDivided((value) => !value)}
          className="min-h-11 flex-1 sm:min-h-7 sm:flex-none"
        >
          Divided
        </Button>
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame>
          <LayoutBody density="flush">
            <LayoutSection
              title="Runs"
              description="Recent executions on this page"
              meta="12 today"
              variant={divided ? "divided" : "default"}
              actions={
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-expanded={open}
                  aria-controls="layout-section-runs-reveal"
                  aria-label={open ? "Collapse runs section" : "Expand runs section"}
                  onClick={() => setOpen((value) => !value)}
                  className="min-h-11 sm:min-h-7"
                >
                  {open ? (
                    <CaretUp data-icon="inline-end" weight="light" />
                  ) : (
                    <CaretDown data-icon="inline-end" weight="light" />
                  )}
                  {open ? "Collapse" : "Expand"}
                </Button>
              }
            >
              {/* Inline reveal: grid-rows 0fr → 1fr + opacity, never a snap. */}
              <div
                id="layout-section-runs-reveal"
                data-slot="layout-section-reveal"
                data-open={open}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="text-sm font-normal text-muted-foreground">
                    Nightly eval and retrieval probe rows live in this page section.
                  </p>
                </div>
              </div>
            </LayoutSection>
            <LayoutSection
              title="Usage"
              description="Tokens this week"
              meta="48.2k"
              variant={divided ? "divided" : "default"}
            >
              <p className="text-sm font-normal text-muted-foreground">
                Second page section - stacked slices inside one LayoutBody main.
              </p>
            </LayoutSection>
          </LayoutBody>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Runs {open ? "expanded" : "collapsed"} | {divided ? "Divided" : "Plain"}
      </p>
    </div>
  )
}
