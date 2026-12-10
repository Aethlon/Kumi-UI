import * as React from "react"

import { AspectRatio, type AspectRatioPreset } from "@kumi/ui/aspect-ratio"
import { SegmentedControl } from "@kumi/ui/segmented-control"

const PRESETS: { value: AspectRatioPreset; label: string }[] = [
  { value: "16/9", label: "16:9" },
  { value: "19/9", label: "19:9" },
  { value: "21/9", label: "21:9" },
  { value: "4/3", label: "4:3" },
  { value: "1/1", label: "1:1" },
]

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

export default function AspectRatioDemo() {
  const [preset, setPreset] = React.useState<AspectRatioPreset>("16/9")
  const loop = useLivingLoop(() =>
    setPreset((current) => {
      const index = PRESETS.findIndex((option) => option.value === current)
      return PRESETS[(index + 1) % PRESETS.length]!.value
    }),
  )
  const active = PRESETS.find((option) => option.value === preset) ?? PRESETS[0]!
  const [numerator, denominator] = active.value.split("/")

  return (
    <div {...loop.loopProps} className="mx-auto grid w-full max-w-sm justify-items-center gap-4">
      <SegmentedControl
        size="sm"
        options={PRESETS}
        value={preset}
        onValueChange={(value) => {
          loop.handOver()
          if (PRESETS.some((option) => option.value === value)) {
            setPreset(value as AspectRatioPreset)
          }
        }}
      />
      <AspectRatio
        preset={preset}
        className="flex w-full items-center justify-center rounded-xl bg-muted"
      >
        <span
          key={active.value}
          className="s02-reveal font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          {numerator} / {denominator}
        </span>
      </AspectRatio>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        RATIO / {active.label} · {(Number(numerator) / Number(denominator)).toFixed(2)} : 1
      </p>
    </div>
  )
}
