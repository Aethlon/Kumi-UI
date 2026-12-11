import * as React from "react"

import { RequestInspector } from "@kumi/ui/request-inspector"

const SCENARIOS = [
  {
    status: 201,
    durationMs: 184,
    responseBody: JSON.stringify({ run_id: "RUN_013", status: "running", queued_at: "08:41:32" }, null, 2),
  },
  {
    status: 200,
    durationMs: 96,
    responseBody: JSON.stringify({ run_id: "RUN_013", status: "complete", queued_at: "08:41:32" }, null, 2),
  },
  {
    status: 404,
    durationMs: 41,
    responseBody: JSON.stringify({ error: "not_found", run_id: "RUN_404" }, null, 2),
  },
] as const

export default function RequestInspectorDemo() {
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
    const id = window.setInterval(() => {
      setStep((current) => (current + 1) % SCENARIOS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const scenario = SCENARIOS[step]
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
      <RequestInspector
        method="POST"
        url="https://api.kumi.dev/v1/runs"
        status={scenario.status}
        durationMs={scenario.durationMs}
        requestHeaders={{
          "content-type": "application/json",
          authorization: "Bearer ••••••••",
          "x-request-id": "REQ_7C21",
        }}
        requestBody={JSON.stringify(
          { agent: "relay-01", task: "fetch_telemetry", prompt: "Nightly sync" },
          null,
          2,
        )}
        responseHeaders={{
          "content-type": "application/json",
          location: "https://api.kumi.dev/v1/runs/RUN_013",
        }}
        responseBody={scenario.responseBody}
      />
    </div>
  )
}
