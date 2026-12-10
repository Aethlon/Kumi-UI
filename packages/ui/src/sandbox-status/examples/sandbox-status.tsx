import * as React from "react"

import { SandboxStatus } from "@kumi/ui/sandbox-status"

const READINGS = [
  { status: "running" as const, cpu: 38, memory: 61, disk: 72 },
  { status: "paused" as const, cpu: 4, memory: 12, disk: 58 },
  { status: "error" as const, cpu: 91, memory: 88, disk: 74 },
]

export default function SandboxStatusDemo() {
  const [tick, setTick] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (!paused.current) setTick((value) => value + 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  const live = READINGS[tick % READINGS.length]

  return (
    <div
      className="grid gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SandboxStatus
        name="Relay sandbox · us-east"
        status={live.status}
        cpu={live.cpu}
        memory={live.memory}
        disk={live.disk}
        uptime="2h 14m"
      />
      <SandboxStatus
        name="Relay sandbox · staging"
        status="paused"
        cpu={4}
        memory={12}
        disk={58}
        uptime="19h 02m"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LIVE / {live.status.toUpperCase()} · {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
