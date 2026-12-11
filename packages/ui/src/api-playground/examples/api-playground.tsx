import * as React from "react"

import { ApiPlayground, type ApiPlaygroundMethod } from "@kumi/ui/api-playground"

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

const STAGES: { method: ApiPlaygroundMethod; url: string }[] = [
  { method: "GET", url: "https://api.kumi.dev/v1/runs/RUN_013" },
  { method: "POST", url: "https://api.kumi.dev/v1/runs" },
  { method: "GET", url: "https://api.kumi.dev/v1/runs/RUN_013/logs?tail=20" },
]

export default function ApiPlaygroundDemo() {
  const [stage, setStage] = React.useState(0)
  const [method, setMethod] = React.useState<ApiPlaygroundMethod>(STAGES[0]?.method ?? "GET")
  const [url, setUrl] = React.useState(STAGES[0]?.url ?? "")
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % STAGES.length
    setStage(next)
    setMethod(STAGES[next]?.method ?? "GET")
    setUrl(STAGES[next]?.url ?? "")
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ApiPlayground
        method={method}
        url={url}
        onMethodChange={setMethod}
        onUrlChange={setUrl}
        onSend={async (sentMethod, sentUrl) =>
          JSON.stringify({ method: sentMethod, url: sentUrl, run_id: "RUN_013", status: "running" }, null, 2)
        }
      />
    </div>
  )
}
