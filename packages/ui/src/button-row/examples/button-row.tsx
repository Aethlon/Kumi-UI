import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ButtonRow } from "@kumi/ui/button-row"

type Align = "start" | "center" | "end" | "between"

const ALIGN_STAGES: Align[] = ["end", "start", "center", "between"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function ButtonRowExample() {
  const [align, setAlign] = React.useState<Align>("end")
  const [bordered, setBordered] = React.useState(false)
  const [saved, setSaved] = React.useState(0)
  const alignRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    alignRef.current = (alignRef.current + 1) % ALIGN_STAGES.length
    setAlign(ALIGN_STAGES[alignRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Row alignment">
        {(["start", "center", "end", "between"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={align === value ? "default" : "secondary"}
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
            className="min-h-11 flex-1 capitalize sm:min-h-8 sm:flex-none"
          >
            {value}
          </Button>
        ))}
        <Button
          type="button"
          size="sm"
          variant={bordered ? "default" : "secondary"}
          aria-pressed={bordered}
          onClick={() => setBordered((value) => !value)}
          className="min-h-11 flex-1 sm:min-h-8 sm:flex-none"
        >
          Rule {bordered ? "on" : "off"}
        </Button>
      </div>
      <ButtonRow align={align} variant={bordered ? "bordered" : "default"}>
        <Button type="button" variant="ghost" className="min-h-11 sm:min-h-8">
          Cancel
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setSaved((value) => value + 1)}
          className="min-h-11 sm:min-h-8"
        >
          Save draft
        </Button>
        <Button
          type="button"
          onClick={() => setSaved((value) => value + 1)}
          className="min-h-11 sm:min-h-8"
        >
          Publish
        </Button>
      </ButtonRow>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Align {align} - saved {saved}x
      </p>
    </div>
  )
}
