import * as React from "react"

import { DevConsole } from "@kumi/ui/dev-console"
import type { DevConsoleLine } from "@kumi/ui/dev-console"

const STEPS: DevConsoleLine[][] = [
  [{ id: "1", text: "session started on :5173", tone: "success", time: "08:42:01" }],
  [
    { id: "1", text: "session started on :5173", tone: "success", time: "08:42:01" },
    { id: "2", text: "vite connected. client ready.", tone: "success", time: "08:42:03" },
  ],
  [
    { id: "1", text: "session started on :5173", tone: "success", time: "08:42:01" },
    { id: "2", text: "vite connected. client ready.", tone: "success", time: "08:42:03" },
    { id: "3", text: "ready in 240ms - 0 errors, 2 warnings", tone: "info", time: "08:42:04" },
  ],
]

export default function DevConsoleDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setStep((value) => (value + 1) % STEPS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <DevConsole
        title="Dev Console"
        lines={STEPS[step]}
        onCommand={(cmd) => {
          if (cmd === "status") return [{ id: "s1", text: "ok - 0 errors, 2 warnings", tone: "success" as const }]
          if (cmd === "help") return "commands: status - help - clear"
          return `no handler for "${cmd}" yet`
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">CONTROLLED LINES - TYPE status AND PRESS RUN</p>
    </div>
  )
}
