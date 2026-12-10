import * as React from "react"

import { QuickEditor } from "@kumi/ui/quick-editor"

const TITLES = ["Weekly digest - draft 3", "Weekly digest - draft 4", "Weekly digest - final"] 

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function QuickEditorExample() {
  const [title, setTitle] = React.useState(TITLES[0])
  const [log, setLog] = React.useState("Rename inline, then Save or press Enter.")
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    const nextIndex = (index + 1) % TITLES.length
    setIndex(nextIndex)
    setTitle(TITLES[nextIndex])
    setLog(`Previewing "${TITLES[nextIndex]}" - Save to keep it.`)
  })
  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <QuickEditor
        label="Title"
        value={title}
        onChange={setTitle}
        onSave={(value) => {
          setTitle(value)
          setLog(`Saved "${value}".`)
        }}
        onCancel={() => setLog("Edit cancelled - value kept.")}
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
        {log}
      </p>
    </div>
  )
}

export default QuickEditorExample
