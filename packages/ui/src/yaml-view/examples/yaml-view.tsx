import * as React from "react"

import { YamlView } from "@kumi/ui/yaml-view"
import { Button } from "@kumi/ui/button"

const DEV = {
  service: "kumi-web",
  replicas: 2,
  ports: [8080, 8443],
  database: { host: "db.internal", port: 5432, ssl: true },
  features: { streaming: true, beta: false },
}

const PROD = {
  service: "kumi-web",
  replicas: 6,
  ports: [8080],
  database: { host: "db.prod.internal", port: 5432, ssl: true },
  features: { streaming: true, beta: true },
}

type Env = "dev" | "prod"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function YamlViewDemo() {
  const [env, setEnv] = React.useState<Env>("dev")
  const loop = useLivingLoop(() => setEnv((current) => (current === "dev" ? "prod" : "dev")))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col items-start gap-3">
      <YamlView data={env === "dev" ? DEV : PROD} filename={`${env}.yaml`} />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Environment">
        <Button
          variant={env === "dev" ? "default" : "ghost"}
          size="sm"
          aria-pressed={env === "dev"}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          onClick={() => {
            loop.handOver()
            setEnv("dev")
          }}
        >
          dev
        </Button>
        <Button
          variant={env === "prod" ? "default" : "ghost"}
          size="sm"
          aria-pressed={env === "prod"}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] sm:min-h-9"
          onClick={() => {
            loop.handOver()
            setEnv("prod")
          }}
        >
          prod
        </Button>
      </div>
    </div>
  )
}
