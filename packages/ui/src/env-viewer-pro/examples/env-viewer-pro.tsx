import * as React from "react"

import { EnvViewerPro } from "@kumi/ui/env-viewer-pro"
import type { EnvVariablePro } from "@kumi/ui/env-viewer-pro"

const ALL: EnvVariablePro[] = [
  { key: "APP_ENV", value: "production", group: "app", description: "Runtime environment name" },
  { key: "AETHLON_API_URL", value: "https://api.kumi.dev", group: "app", description: "Public API base URL" },
  { key: "DATABASE_URL", value: "postgres://db.internal:5432/kumi", group: "data", description: "Primary Postgres DSN" },
  { key: "OPENAI_API_KEY", value: "sk-kumi-7f3k9d2", group: "ai", secret: true, description: "Model provider key" },
  { key: "WEBHOOK_SECRET", value: "whsec_grid_42", group: "app", secret: true, description: "Delivery signing secret" },
]

const STEPS: EnvVariablePro[][] = [
  ALL,
  ALL.filter((variable) => variable.group === "app" || variable.group === "data"),
  [...ALL, { key: "REDIS_URL", value: "redis://cache.internal:6379", group: "data", description: "Session cache" }],
]

export default function EnvViewerProDemo() {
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
      <EnvViewerPro title="Production environment" variables={STEPS[step]} />
    </div>
  )
}
