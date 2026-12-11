import * as React from "react"

import { GenerativeForm } from "@kumi/ui/generative-form"

const PRESETS = [
  { name: "RELAY-0420", mode: "Primary", telemetry: true },
  { name: "RELAY-0731", mode: "Mirror", telemetry: false },
  { name: "RELAY-1058", mode: "Archive", telemetry: true },
] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function GenerativeFormDemo() {
  const [cycle, setCycle] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [status, setStatus] = React.useState("")
  const preset = PRESETS[cycle % PRESETS.length] ?? PRESETS[0]

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => setCycle((value) => value + 1), 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-sm min-w-0 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <GenerativeForm
        key={cycle}
        submitLabel="Save channels"
        fields={[
          { name: "name", label: "Channel name", type: "text", placeholder: "RELAY-0420", defaultValue: preset.name },
          { name: "mode", label: "Mode", type: "select", options: ["Primary", "Mirror", "Archive"], defaultValue: preset.mode },
          { name: "telemetry", label: "Telemetry", type: "switch", defaultValue: preset.telemetry },
        ]}
        onSubmit={(values) => {
          setStopped(true)
          setStatus(
            `SUBMITTED — ${String(values.name ?? "")} · ${String(values.mode ?? "")} · TELEMETRY ${
              values.telemetry === true ? "ON" : "OFF"
            }`,
          )
        }}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {status ||
          `${preset.name} · MODE ${preset.mode.toUpperCase()} · TELEMETRY ${
            preset.telemetry ? "ON" : "OFF"
          }`}
      </p>
    </div>
  )
}
