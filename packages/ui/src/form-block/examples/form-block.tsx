import * as React from "react"

import { FormBlock, type FormBlockValues } from "@kumi/ui/form-block"
import { useDemoValues } from "@kumi/ui/playground"

type Surface = "card" | "flat" | "tonal"

const SURFACES: Surface[] = ["card", "tonal", "flat"]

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

export function FormBlockExample() {
  const v = useDemoValues<{
    surface: Surface
    showNameField: boolean
    disabled: boolean
  }>("form-block")
  const [stage, setStage] = React.useState(0)
  const [submissions, setSubmissions] = React.useState<FormBlockValues[]>([])
  const loop = useLivingLoop(() => setStage((value) => value + 1))

  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const surface = playgroundTouched ? v.surface : SURFACES[stage % SURFACES.length]

  const last = submissions[submissions.length - 1]

  return (
    <div {...loop.loopProps} className="flex w-full flex-col gap-4">
      <FormBlock
        surface={surface}
        disabled={v.disabled}
        showNameField={v.showNameField}
        badgeLabel="Newsletter"
        title="Get the weekly briefing"
        description="One short email a week on agent tooling — what's new, what shipped, and what to try next."
        hint="Try an invalid address to see the error, then a valid one like jane@example.com."
        meta={
          last
            ? `SUBMISSIONS · ${submissions.length} — LAST · ${last.email.toUpperCase()}`
            : `SUBMISSIONS · ${submissions.length}`
        }
        onSubmitSuccess={(values) => {
          loop.handOver()
          setSubmissions((current) => [...current, values])
        }}
      />
    </div>
  )
}

export default FormBlockExample
