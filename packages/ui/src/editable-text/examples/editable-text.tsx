import * as React from "react"

import { EditableText } from "@kumi/ui/editable-text"

const STAGES = [
  "Notes from the release review",
  "Release review — draft saved",
  "Ship the matte surface pass",
  "Notes from the release review",
] as const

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

function EditableTextExample() {
  const [headline, setHeadline] = React.useState<string>(STAGES[0])
  const [notes, setNotes] = React.useState("Ship the matte surface pass, then re-run the a11y sweep.")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setHeadline(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-4">
      <EditableText
        value={headline}
        onSave={(next) => {
          loop.handOver()
          setHeadline(next)
        }}
        ariaLabel="Edit headline"
      />
      <EditableText
        value={notes}
        multiline
        onSave={(next) => {
          loop.handOver()
          setNotes(next)
        }}
        ariaLabel="Edit notes"
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
        {"headline=" + (headline || "—") + " · notes_chars=" + notes.length}
      </p>
    </div>
  )
}

export { EditableTextExample }
export default EditableTextExample
