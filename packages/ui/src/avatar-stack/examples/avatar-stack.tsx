import * as React from "react"

import { AvatarStack, type AvatarStackPerson } from "@kumi/ui/avatar-stack"
import { Button } from "@kumi/ui/button"

const PEOPLE: AvatarStackPerson[] = [
  { name: "Miko Tanaka", initials: "MT", tone: "sky" },
  { name: "Keropunk", initials: "KP", tone: "emerald" },
  { name: "Yuki Oni", initials: "YO", tone: "rose" },
  { name: "CRT Zero", initials: "CZ", tone: "violet" },
  { name: "Ada Lovelace", initials: "AL", tone: "amber" },
  { name: "Grace Hopper", initials: "GH", tone: "brand" },
]

type StackSize = "sm" | "default" | "lg"

const MAX_STAGES = [3, 2, 4, 5] as const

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

export default function AvatarStackExample() {
  const [max, setMax] = React.useState(3)
  const [size, setSize] = React.useState<StackSize>("default")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % MAX_STAGES.length
    setMax(MAX_STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Avatar stack options">
        {[2, 3, 4].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            onClick={() => setMax(value)}
            className="min-h-11 touch-manipulation active:scale-[0.98] sm:min-h-9"
          >
            Show {value}
          </Button>
        ))}
        {(["sm", "default", "lg"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={size === value ? "default" : "secondary"}
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="min-h-11 touch-manipulation capitalize active:scale-[0.98] sm:min-h-9"
          >
            {value}
          </Button>
        ))}
      </div>
      <AvatarStack people={PEOPLE} max={max} size={size} label="Workspace members" />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Showing {Math.min(max, PEOPLE.length)} of {PEOPLE.length} - size {size}
      </p>
    </div>
  )
}
