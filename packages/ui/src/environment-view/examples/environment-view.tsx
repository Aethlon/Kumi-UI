import * as React from "react"

import { EnvironmentView, type EnvironmentVariable } from "@kumi/ui/environment-view"

const PRESETS: EnvironmentVariable[][] = [
  [
    { key: "NODE_ENV", value: "production", description: "Runtime mode for the run" },
    { key: "RUN_WORKSPACE", value: "run/A101", description: "Isolated branch workspace" },
    { key: "SANDBOX_TOKEN", value: "sbx_live_9f27ac", secret: true, description: "Short-lived sandbox credential" },
    { key: "MODEL", value: "muse-ember-1.1", description: "Pinned model for this run" },
  ],
  [
    { key: "NODE_ENV", value: "staging", description: "Runtime mode for the run" },
    { key: "RUN_WORKSPACE", value: "run/B204", description: "Isolated branch workspace" },
    { key: "SANDBOX_TOKEN", value: "sbx_stage_41d0be", secret: true, description: "Short-lived sandbox credential" },
    { key: "MODEL", value: "muse-ember-1.2", description: "Pinned model for this run" },
  ],
]
const LOOP_MS = 2800

/* Calm autoplay: cycles state every ~2.8s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function EnvironmentViewExample() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const [preset, setPreset] = React.useState(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    setPreset((current) => (current + 1) % PRESETS.length)
  })

  return (
    <div
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <EnvironmentView variables={PRESETS[preset] ?? PRESETS[0]!} onCopy={(key) => setLastCopied(key)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        COPIED / {lastCopied ?? "NONE"}
      </p>
    </div>
  )
}
