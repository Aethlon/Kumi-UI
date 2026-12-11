import * as React from "react"

import { FieldBuilder, type FieldConfig } from "@kumi/ui/field-builder"

const CONFIGS: readonly FieldConfig[] = [
  {
    label: "Full name",
    type: "text",
    placeholder: "Ada Lovelace",
    required: false,
    disabled: false,
    options: ["Option 1", "Option 2"],
  },
  {
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    required: true,
    disabled: false,
    options: ["Work", "Personal"],
  },
  {
    label: "Topic",
    type: "select",
    placeholder: "Choose a topic",
    required: true,
    disabled: false,
    options: ["Support", "Billing", "Sales"],
  },
  {
    label: "Email me product updates",
    type: "toggle",
    placeholder: "",
    required: false,
    disabled: false,
    options: ["Option 1", "Option 2"],
  },
]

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function FieldBuilderDemo() {
  const indexRef = React.useRef(1)
  const [config, setConfig] = React.useState<FieldConfig>(CONFIGS[1])
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % CONFIGS.length
    setConfig(CONFIGS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <FieldBuilder
        value={config}
        onChange={(next) => {
          loop.handOver()
          setConfig(next)
        }}
      />
      <p aria-live="polite" className="mt-3 font-dotmatrix text-xs text-muted-foreground">
        TYPE {config.type.toUpperCase()} · {config.required ? "REQUIRED" : "OPTIONAL"} · {config.options.length}{" "}
        OPTIONS
      </p>
    </div>
  )
}

export function FieldBuilderExample() {
  return <FieldBuilderDemo />
}
