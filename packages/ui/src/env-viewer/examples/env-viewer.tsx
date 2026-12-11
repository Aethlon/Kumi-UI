import * as React from "react"

import { EnvViewer } from "@kumi/ui/env-viewer"
import type { EnvVariable } from "@kumi/ui/env-viewer"

const ALL: EnvVariable[] = [
  { key: "AETHLON_API_URL", value: "https://api.kumi.dev" },
  { key: "RELAY_REGION", value: "eu-west-1" },
  { key: "OPENAI_API_KEY", value: "sk-kumi-7f3k9d2", secret: true },
  { key: "WEBHOOK_SECRET", value: "whsec_grid_42", secret: true },
]

const STEPS: EnvVariable[][] = [
  ALL,
  ALL.slice(0, 2),
  [...ALL, { key: "QUEUE_URL", value: "sqs://eu-west-1/kumi-jobs" }],
]

export default function EnvViewerDemo() {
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
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <EnvViewer variables={STEPS[step]} />
    </div>
  )
}
