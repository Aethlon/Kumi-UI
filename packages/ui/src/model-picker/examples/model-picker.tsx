import * as React from "react"

import { ModelPicker } from "@kumi/ui/model-picker"

/* Living example: the selected model advances through the roster until the
   user interacts. Pauses on hover/focus, hands over permanently on first
   press, static under prefers-reduced-motion. */
const MODELS = [
  {
    id: "meridian-pro",
    label: "Meridian Pro",
    provider: "Lumen",
    quality: 0.94,
    speed: 0.48,
    price: "$6 / 1M",
    ttft: "820ms",
  },
  {
    id: "meridian-flash",
    label: "Meridian Flash",
    provider: "Lumen",
    quality: 0.78,
    speed: 0.92,
    price: "$0.80 / 1M",
    ttft: "180ms",
  },
  {
    id: "atlas-deep",
    label: "Atlas Deep",
    provider: "Northwind",
    quality: 0.88,
    speed: 0.34,
    price: "$4 / 1M",
    ttft: "1.1s",
  },
  {
    id: "atlas-mini",
    label: "Atlas Mini",
    provider: "Northwind",
    quality: 0.66,
    speed: 0.98,
    price: "$0.25 / 1M",
    ttft: "120ms",
  },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ModelPickerDemo() {
  const [value, setValue] = React.useState("meridian-flash")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(1)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % MODELS.length
      setValue(MODELS[stepRef.current].id)
    }, 2700)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex flex-col items-start gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ModelPicker models={MODELS} value={value} onChange={setValue} />
      <p key={value} className="s02-pop-in font-dotmatrix text-xs text-muted-foreground uppercase">
        Selected {value}
      </p>
    </div>
  )
}
