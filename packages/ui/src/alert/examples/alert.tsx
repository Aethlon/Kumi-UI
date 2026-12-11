import * as React from "react"

import { Alert, AlertDescription, AlertTitle } from "@kumi/ui/alert"
import { InfoIcon, TriangleAlertIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type AlertValues = { variant: "default" | "destructive" }

const MESSAGES = {
  default: [
    { title: "Relay online", description: "AETHLON-02 reporting nominal across all channels." },
    { title: "Relay synced", description: "AETHLON-02 finished its last telemetry pass." },
  ],
  destructive: [
    { title: "Relay offline", description: "Retry window closing. Operator intervention required." },
    { title: "Relay unreachable", description: "Three checks missed. Operator intervention required." },
  ],
} as const

export default function AlertDemo() {
  const v = useDemoValues<AlertValues>("alert")
  const destructive = v.variant === "destructive"
  const [index, setIndex] = React.useState(0)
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
    const id = window.setInterval(() => setIndex((value) => (value + 1) % 2), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const message = MESSAGES[destructive ? "destructive" : "default"][index]

  return (
    <div
      className="w-full max-w-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <Alert key={`${v.variant}-${index}`} variant={v.variant}>
        {destructive ? <TriangleAlertIcon /> : <InfoIcon />}
        <AlertTitle>{message.title}</AlertTitle>
        <AlertDescription>{message.description}</AlertDescription>
      </Alert>
    </div>
  )
}
