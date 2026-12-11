import * as React from "react"

import { SchemaBuilder, type SchemaField } from "@kumi/ui/schema-builder"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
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

const INITIAL_FIELDS: SchemaField[] = [
  { id: "title", name: "title", type: "string", required: true },
  { id: "score", name: "score", type: "number", required: false },
  { id: "active", name: "active", type: "boolean", required: false },
  { id: "status", name: "status", type: "enum", required: true },
]

const STAGES: SchemaField[][] = [
  INITIAL_FIELDS,
  [...INITIAL_FIELDS, { id: "region", name: "region", type: "string", required: false }],
  [
    ...INITIAL_FIELDS,
    { id: "region", name: "region", type: "string", required: true },
  ],
  INITIAL_FIELDS.filter((field) => field.id !== "active"),
]

function SchemaBuilderExample() {
  const [fields, setFields] = React.useState<SchemaField[]>(INITIAL_FIELDS)
  const [, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStage((value) => {
      const nextStage = (value + 1) % STAGES.length
      setFields(STAGES[nextStage] ?? INITIAL_FIELDS)
      return nextStage
    })
  })
  const required = fields.filter((field) => field.required).length

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <SchemaBuilder value={fields} onChange={setFields} />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
        FIELDS / {fields.length} · REQUIRED / {required}
      </p>
    </div>
  )
}

function SchemaBuilderEmptyExample() {
  return (
    <div className="flex w-full max-w-md min-w-0">
      <SchemaBuilder value={[]} disabled />
    </div>
  )
}

export { SchemaBuilderExample, SchemaBuilderEmptyExample }
export default SchemaBuilderExample
