import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFooter } from "@kumi/ui/layout-footer"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { Plus } from "@phosphor-icons/react"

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

export default function LayoutFooterExample() {
  const [count, setCount] = React.useState(2)
  const [variantIndex, setVariantIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setVariantIndex((index) => (index + 1) % VARIANTS.length),
  )
  const variant = VARIANTS[variantIndex]

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...loop}>
      <div className="overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame>
          <LayoutBody density="compact">
            <p className="text-sm font-normal">Mini page body above the footer landmark.</p>
            <p className="text-sm font-normal text-muted-foreground">
              The page footer closes the document: summary copy, telemetry meta and actions live
              here, not in an instrument strip.
            </p>
          </LayoutBody>
          <LayoutFooter
            variant={variant}
            meta={`${count} items | saved`}
            actions={
              <Button
                type="button"
                size="sm"
                aria-label="Add item"
                onClick={() => setCount((value) => value + 1)}
              >
                <Plus data-icon="inline-start" weight="light" />
                Add
              </Button>
            }
          >
            Example workspace - page footer
          </LayoutFooter>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | count {count}
      </p>
    </div>
  )
}
