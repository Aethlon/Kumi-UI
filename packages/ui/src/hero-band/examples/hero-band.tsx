import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { HeroBand } from "@kumi/ui/hero-band"

const ALIGN_STAGES = ["left", "center"] as const
type Align = (typeof ALIGN_STAGES)[number]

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

export default function HeroBandDemo() {
  const [stage, setStage] = React.useState(0)
  const [started, setStarted] = React.useState(false)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % ALIGN_STAGES.length))
  const align: Align = ALIGN_STAGES[stage]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <HeroBand
        align={align}
        eyebrow="Kumi / Core"
        title="Calm surfaces for"
        accent="loud systems"
        description="Obsidian matte bands, hairline borders and purposeful telemetry signals — no gradient sheen, ever."
        meta="MIT / OPEN SOURCE"
        actions={
          <>
            <Button type="button" className="max-sm:min-h-11" onClick={() => setStarted(true)}>
              {started ? "Exploring" : "Start exploring"}
              <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
            </Button>
            <Button type="button" variant="outline" className="max-sm:min-h-11">
              Read the guide
            </Button>
          </>
        }
        media={
          <div className="flex flex-col gap-2 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
            <span className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm font-normal text-foreground">Miko Kato</span>
              <Badge variant="outline" className="font-dotmatrix">
                LIVE
              </Badge>
            </span>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              ROUTE / 07 · 08:42
            </span>
          </div>
        }
      />
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Align {align}
      </p>
    </div>
  )
}
