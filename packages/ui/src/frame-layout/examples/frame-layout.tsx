import * as React from "react"

import { FrameBody } from "@kumi/ui/frame-body"
import { FrameLayout } from "@kumi/ui/frame-layout"
import { FramePanel } from "@kumi/ui/frame-panel"
import { FrameSection } from "@kumi/ui/frame-section"
import { CheckCircle } from "@phosphor-icons/react"

const STAGES = [
  { variant: "default", footer: true },
  { variant: "quiet", footer: false },
  { variant: "muted", footer: true },
] as const
type Stage = (typeof STAGES)[number]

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

export default function FrameLayoutExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % STAGES.length))
  const { variant, footer: footerShown }: Stage = STAGES[stage]

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-3">
      <FrameLayout
        variant={variant}
        title="Observatory"
        description="Outer instrument frame"
        meta="#OBS-01 · live"
        footer={
          footerShown ? (
            <span className="text-xs font-normal text-muted-foreground">
              Frame footer strip
            </span>
          ) : undefined
        }
        footerMeta={footerShown ? "synced 08:42" : undefined}
      >
        <FrameBody density="comfortable">
          <div className="grid gap-3 sm:grid-cols-2">
            <FramePanel title="Runs" meta="12" footerMeta="30s">
              <p className="flex items-center gap-2 text-sm font-normal">
                <CheckCircle size={16} weight="light" className="text-rx-emerald" aria-hidden />
                Nightly eval passed
              </p>
            </FramePanel>
            <FramePanel title="Usage" meta="48.2k tokens">
              <p className="text-sm font-normal text-muted-foreground">
                Panels nest one level inside the frame body.
              </p>
            </FramePanel>
          </div>
          <FrameSection title="Notes" meta="2" density="flush">
            <p className="text-sm font-normal text-muted-foreground">
              Sections can also live directly in the frame body.
            </p>
          </FrameSection>
        </FrameBody>
      </FrameLayout>
      <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Variant {variant} · footer {footerShown ? "shown" : "hidden"}
      </p>
    </div>
  )
}
