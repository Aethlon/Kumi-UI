import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "ghost" | "link"

type BadgeValues = {
  variant: BadgeVariant
}

const LABELS: Record<BadgeVariant, string> = {
  default: "ONLINE",
  secondary: "MIRROR",
  outline: "OUTLINE",
  destructive: "OFFLINE",
  ghost: "GHOST",
  link: "LINK",
}

const STAGES: BadgeVariant[] = ["default", "secondary", "destructive", "outline"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function BadgeDemo() {
  const v = useDemoValues<BadgeValues>("badge")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % STAGES.length))

  /* A playground variant change takes over from the autoplay loop. */
  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const variant = playgroundTouched ? v.variant : STAGES[stage % STAGES.length]

  return (
    <div {...loop} className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant={variant}>{LABELS[variant]}</Badge>
        <Badge
          variant="link"
          render={<a href="#badge-preview" onClick={(e) => e.preventDefault()} />}
        >
          View run 42
        </Badge>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {variant}
      </p>
    </div>
  )
}
