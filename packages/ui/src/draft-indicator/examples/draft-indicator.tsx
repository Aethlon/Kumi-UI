import * as React from "react"

import {
  DraftIndicator,
  useDraftIndicator,
} from "@kumi/ui/draft-indicator"

export default function DraftIndicatorDemo() {
  const draft = useDraftIndicator()
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const stateRef = React.useRef(draft.state)
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    stateRef.current = draft.state
  }, [draft.state])

  React.useEffect(() => {
    if (reduced || paused || handed) return
    const timer = window.setInterval(() => {
      if (stateRef.current === "idle") draft.save()
      else if (stateRef.current === "saved") draft.reset()
    }, 2600)
    return () => window.clearInterval(timer)
    // draft.save/reset are stable callbacks from useDraftIndicator.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, handed, reduced])

  return (
    <div
      className="flex flex-wrap items-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
    >
      <DraftIndicator state="idle" />
      <DraftIndicator state="saved" savedAt="12:04:31" />
      <DraftIndicator
        state={draft.state}
        savedAt={draft.savedAt}
        onSave={() => {
          setHanded(true)
          draft.save()
        }}
        onRetry={() => {
          setHanded(true)
          draft.save()
        }}
      />
    </div>
  )
}
