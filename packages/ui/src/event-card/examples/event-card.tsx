import * as React from "react"

import { EventCard } from "@kumi/ui/event-card"

const SEQUENCE = ["deploy", "latency"]

export default function EventCardDemo() {
  const [selected, setSelected] = React.useState("deploy")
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
    const id = window.setInterval(() => {
      setSelected((value) => {
        const index = SEQUENCE.indexOf(value)
        return SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <EventCard
        kind="success"
        title="Deploy finished"
        description="kumi-web@1.4.2 is live in eu-west-1"
        time="08:42"
        meta="deploy_8821"
        selected={selected === "deploy"}
        onClick={() => setSelected("deploy")}
      />
      <EventCard
        kind="warning"
        title="Latency above budget"
        description="p95 on /v1/search crossed 800ms for 3 minutes"
        time="08:37"
        meta="alert_latency"
        selected={selected === "latency"}
        onClick={() => setSelected("latency")}
      />
      <EventCard
        kind="event"
        title="invoice.paid"
        description="inv_1042 settled for 42.00 USD"
        time="08:42"
        meta="webhook"
      />
    </div>
  )
}
