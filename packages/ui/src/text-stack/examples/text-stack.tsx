import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { TextStack } from "@kumi/ui/text-stack"

type Align = "start" | "center" | "end"

const SCENES = [
  {
    title: "Nightly eval - run A013F",
    subtitle: "Passing with three flaky traces flagged for review",
    meta: "08:42 - 98% - #A013F",
    badge: "98%",
  },
  {
    title: "Support digest - morning",
    subtitle: "Latency mentions down, retries flagged for follow-up",
    meta: "09:15 - 42 mentions - #B2041",
    badge: "42",
  },
  {
    title: "Release train - relay-07",
    subtitle: "Healthy path serving eu-west-1 with no rollbacks",
    meta: "10:03 - 128 runs - #C7710",
    badge: "128",
  },
] as const

function usePrefersReducedMotionExample() {
  const [reduced, setReduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return reduced
}

export default function TextStackExample() {
  const [align, setAlign] = React.useState<Align>("start")
  const [showMeta, setShowMeta] = React.useState(true)
  const [scene, setScene] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [takenOver, setTakenOver] = React.useState(false)
  const reducedMotion = usePrefersReducedMotionExample()
  const loopActive = !paused && !takenOver && !reducedMotion
  const current = SCENES[scene % SCENES.length]

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => {
      setScene((value) => (value + 1) % SCENES.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [loopActive])

  const takeOver = () => setTakenOver(true)

  return (
    <div
      data-example="text-stack"
      data-paused={paused || undefined}
      data-loop-active={loopActive || undefined}
      data-handover={takenOver || undefined}
      data-scene-index={scene % SCENES.length}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Text alignment">
        {(["start", "center", "end"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={align === value ? "default" : "secondary"}
            aria-pressed={align === value}
            onClick={() => {
              takeOver()
              setAlign(value)
            }}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
        <Button
          type="button"
          size="sm"
          variant={showMeta ? "default" : "secondary"}
          aria-pressed={showMeta}
          onClick={() => {
            takeOver()
            setShowMeta((value) => !value)
          }}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Meta {showMeta ? "on" : "off"}
        </Button>
      </div>
      <div className="flex min-h-16 items-start rounded-lg border border-border/35 bg-card px-3 py-2.5">
        <TextStack
          align={align}
          title={current.title}
          subtitle={current.subtitle}
          meta={showMeta ? current.meta : undefined}
          trailing={<Badge variant="secondary">{current.badge}</Badge>}
        />
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Align {align} - meta {showMeta ? "on" : "off"} - scene{" "}
        {String((scene % SCENES.length) + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
      </p>
    </div>
  )
}
