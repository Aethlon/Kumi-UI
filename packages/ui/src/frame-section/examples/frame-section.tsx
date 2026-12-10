import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameBody } from "@kumi/ui/frame-body"
import { FrameHeader } from "@kumi/ui/frame-header"
import { FrameSection } from "@kumi/ui/frame-section"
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

export default function FrameSectionExample() {
  const [open, setOpen] = React.useState(true)
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <FrameHeader title="Workspace" meta="2 sections" />
        <FrameBody density="flush">
          <FrameSection
            title="Runs"
            description="Recent executions"
            meta={open ? "12 today" : "collapsed"}
            variant="divided"
            actions={
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-expanded={open}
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
            <div
              data-slot="frame-section-reveal"
              data-state={open ? "open" : "closed"}
              inert={!open}
              className={
                "grid transition-[grid-template-rows,opacity] motion-reduce:transition-none " +
                (open
                  ? "grid-rows-[1fr] opacity-100 duration-[var(--duration-menu)] ease-[var(--ease-smooth)]"
                  : "grid-rows-[0fr] opacity-0 duration-[var(--duration-menu-exit)] ease-[var(--ease-exit)]")
              }
            >
              <div className="min-h-0 overflow-hidden">
                <p className="text-sm font-normal text-muted-foreground">
                  Nightly eval and retrieval probe rows live here.
                </p>
              </div>
            </div>
          </FrameSection>
          <FrameSection
            title="Usage"
            description="Tokens this week"
            meta="48.2k"
            variant="divided"
          >
            <p className="text-sm font-normal text-muted-foreground">
              Second divided slice — sections stack inside one frame body.
            </p>
          </FrameSection>
        </FrameBody>
      </div>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Runs {open ? "expanded" : "collapsed"}
      </p>
    </div>
  )
}
