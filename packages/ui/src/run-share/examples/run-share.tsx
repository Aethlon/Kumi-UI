import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunShare } from "@kumi/ui/run-share"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

const LINKS = {
  a: "https://kumi.example/runs/RUN-0420",
  b: "https://kumi.example/runs/RUN-0417",
} as const

export default function RunShareDemo() {
  const [which, setWhich] = React.useState<keyof typeof LINKS>("a")
  const [copies, setCopies] = React.useState(0)
  const demoRef = React.useRef<HTMLDivElement>(null)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    demoRef.current
      ?.querySelector<HTMLButtonElement>('button[aria-label="Copy link"], button[aria-label="Copied"]')
      ?.click()
  })

  return (
    <div
      ref={demoRef}
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunShare url={LINKS[which]} subtitle={which === "a" ? "RUN-0420" : "RUN-0417"} onCopy={() => setCopies((n) => n + 1)} />
      <div className="flex flex-wrap items-center gap-1.5">
        {(Object.keys(LINKS) as (keyof typeof LINKS)[]).map((key) => (
          <Button
            key={key}
            type="button"
            size="xs"
            variant={which === key ? "secondary" : "ghost"}
            aria-pressed={which === key}
            onClick={() => setWhich(key)}
            className="font-dotmatrix text-[0.65rem] uppercase"
          >
            Run {key === "a" ? "0420" : "0417"}
          </Button>
        ))}
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          COPIES / {copies}
        </p>
      </div>
    </div>
  )
}
