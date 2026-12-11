import * as React from "react"
import { AiFormBuilder, type AiFormBuilderFieldDraft } from "@kumi/ui/ai-form-builder"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

/* Living preview: a calm autoplay of the builder's primary states. It pauses
   on hover/focus, hands over permanently on the first user interaction, and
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

const STAGES: readonly (readonly AiFormBuilderFieldDraft[])[] = [
  [
    { kind: "text", label: "Workspace name", placeholder: "Aethlon" },
    { kind: "email", label: "Work email", placeholder: "ops@aethlon.xyz" },
    { kind: "select", label: "Team size", options: ["1–10", "11–50", "50+"] },
  ],
  [
    { kind: "text", label: "Workspace name", placeholder: "Aethlon" },
    { kind: "email", label: "Work email", placeholder: "ops@aethlon.xyz" },
    { kind: "select", label: "Team size", options: ["1–10", "11–50", "50+"] },
    { kind: "toggle", label: "Notify me of updates" },
  ],
  [
    { kind: "text", label: "Full name", placeholder: "Jane Doe" },
    { kind: "email", label: "Email address", placeholder: "jane@example.com" },
    { kind: "select", label: "Plan", options: ["Starter", "Team", "Scale"] },
    { kind: "toggle", label: "Notify me of updates" },
  ],
]

export function AiFormBuilderExample() {
  const v = useDemoValues<Values>("ai-form-builder")
  const [stage, setStage] = React.useState(0)
  const [summary, setSummary] = React.useState("3 fields active · click Generate fields or submit preview")
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 max-w-3xl gap-3">
      <AiFormBuilder
        key={stage}
        title="Onboarding waitlist form"
        description="Add inputs from the left palette, auto-generate suggested fields, and test live submission."
        variant={v.variant}
        disabled={v.disabled}
        initialFields={STAGES[stage]}
        onFieldsChange={(fields) =>
          setSummary(`${fields.length} ${fields.length === 1 ? "field" : "fields"}: ${fields.map((f) => f.label).join(", ")}`)
        }
        onSubmit={(values) => setSummary(`Submitted payload: ${JSON.stringify(values)}`)}
      />
      <p
        aria-live="polite"
        className="truncate font-dotmatrix text-xs text-muted-foreground"
      >
        {summary.toUpperCase()}
      </p>
    </div>
  )
}

export default AiFormBuilderExample
