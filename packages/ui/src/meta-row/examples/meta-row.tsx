import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MetaRow, type MetaRowSeparator } from "@kumi/ui/meta-row"

const SEPARATORS: MetaRowSeparator[] = ["dot", "slash", "none"]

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

export default function MetaRowExample() {
  const [separator, setSeparator] = React.useState<MetaRowSeparator>("dot")
  const loop = useLivingLoop(() =>
    setSeparator((current) => SEPARATORS[(SEPARATORS.indexOf(current) + 1) % SEPARATORS.length]),
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Meta separator">
        {SEPARATORS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={separator === value ? "default" : "secondary"}
            aria-pressed={separator === value}
            onClick={() => setSeparator(value)}
            className="min-h-11 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <MetaRow
        separator={separator}
        items={[
          { label: "Run", value: "#A013F" },
          { label: "Started", value: "08:42" },
          { label: "Checks", value: "12/12", tone: "emerald" },
          { label: "Latency", value: "184ms", tone: "brand" },
          { label: "Retries", value: "0", tone: "neutral" },
        ]}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Separator {separator}
      </p>
    </div>
  )
}
