import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SpecimenFrame } from "@kumi/ui/specimen-frame"

const SPECIMENS = [
  {
    index: "01",
    label: "Latency probe",
    description: "Median round-trip across regions",
    meta: "184ms",
    body: "eu-west 161ms - us-east 192ms - ap-south 201ms",
  },
  {
    index: "02",
    label: "Eval trace",
    description: "Nightly quality gate specimen",
    meta: "98% pass",
    body: "128 traces sampled, 3 flagged for review.",
  },
  {
    index: "03",
    label: "Token budget",
    description: "Weekly spend specimen",
    meta: "61%",
    body: "61% of the weekly envelope consumed by day four.",
  },
] as const

type FrameVariant = "default" | "quiet" | "muted"

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function SpecimenFrameExample() {
  const [position, setPosition] = React.useState(0)
  const [variant, setVariant] = React.useState<FrameVariant>("default")
  const specimen = SPECIMENS[position % SPECIMENS.length]
  const loop = useCalmLoop(() => setPosition((value) => (value + 1) % SPECIMENS.length))

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Specimen controls">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setPosition((value) => (value + 1) % SPECIMENS.length)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Next specimen
        </Button>
        {(["default", "quiet", "muted"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <SpecimenFrame
        index={specimen.index}
        label={specimen.label}
        description={specimen.description}
        meta={specimen.meta}
        variant={variant}
      >
        <p className="text-sm font-normal text-foreground">{specimen.body}</p>
        <p className="text-sm font-normal text-muted-foreground">
          Indexed specimen - the header chip keeps dense frames scannable.
        </p>
      </SpecimenFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Specimen {specimen.index} - variant {variant}
      </p>
    </div>
  )
}
