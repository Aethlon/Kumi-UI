import * as React from "react"

import { ApiCard } from "@kumi/ui/api-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const OPERATIONS = [
  {
    name: "Create invoice",
    method: "POST",
    path: "/v1/invoices",
    description: "Creates a draft invoice and optionally finalizes it in the same request.",
    version: "v1.4",
    auth: "Bearer",
    tags: ["billing", "idempotent"],
    stability: "stable" as const,
  },
  {
    name: "List webhooks",
    method: "GET",
    path: "/v1/webhooks?limit=25",
    description: "Returns webhook endpoints owned by the current workspace.",
    version: "v1.4",
    auth: "API key",
    tags: ["webhooks"],
    stability: "beta" as const,
  },
  {
    name: "Delete webhook",
    method: "DELETE",
    path: "/v1/webhooks/wh_9f31",
    description: "Removes an endpoint and stops deliveries to it immediately.",
    version: "v1.4",
    auth: "Bearer",
    tags: ["webhooks", "destructive"],
    stability: "experimental" as const,
  },
]

export default function ApiCardDemo() {
  const [stage, setStage] = React.useState(0)
  const [lastAction, setLastAction] = React.useState("")
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % OPERATIONS.length))
  const operation = OPERATIONS[stage] ?? OPERATIONS[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ApiCard
        {...operation}
        onTry={() => setLastAction(`Tried ${operation.name}`)}
        onOpen={() => setLastAction(`Opened ${operation.name} docs`)}
      />
      <ApiCard
        name="Get invoice"
        method="GET"
        path="/v0/invoices/:id"
        description="Superseded by the v1 invoice resource."
        version="v0.9"
        auth="API key"
        tags={["billing"]}
        stability="beta"
        deprecated
      />
      {lastAction ? (
        <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {lastAction}
        </p>
      ) : null}
    </div>
  )
}
