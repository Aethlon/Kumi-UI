import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CtaBand } from "@kumi/ui/cta-band"

type Surface = "default" | "brand"

/* Living preview: the band alternates surfaces on a calm deterministic loop.
   It pauses on hover/focus, hands over on the first interaction and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    takeOver: () => setHandedOver(true),
    props: {
      "data-autoplay": handedOver
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "running",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function CtaBandDemo() {
  const [surface, setSurface] = React.useState<Surface>("default")
  const [clicks, setClicks] = React.useState(0)
  const loop = useLivingLoop(() =>
    setSurface((value) => (value === "default" ? "brand" : "default")),
  )

  return (
    <div {...loop.props} className="flex w-full min-w-0 flex-col gap-2">
      <CtaBand
        variant={surface}
        eyebrow="Get started"
        title="Ship the next relay tonight"
        description="One matte band, two actions, zero gradient. The primary action carries the intent."
        meta="TRIAL / 14 DAYS Â· NO CARD"
        primaryAction={
          <Button
            type="button"
            variant={surface === "brand" ? "secondary" : "default"}
            onClick={() => {
              loop.takeOver()
              setClicks((value) => value + 1)
            }}
          >
            Start free
            <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
          </Button>
        }
        secondaryAction={
          <Button type="button" variant={surface === "brand" ? "ghost" : "outline"}>
            Talk to us
          </Button>
        }
      />
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Clicks / {clicks}
      </span>
    </div>
  )
}
