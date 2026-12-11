import * as React from "react"

import { HtmlEditor, type HtmlEditorView } from "@kumi/ui/html-editor"
import { Badge } from "@kumi/ui/badge"

const STARTER = "<section>\n  <h2>Release note</h2>\n  <p>Ship the summary first.</p>\n</section>"
const UPDATED = "<section>\n  <h2>Release note</h2>\n  <p>Ship the summary first, then the details.</p>\n</section>"

type Stage = { view: HtmlEditorView; html: string }

const STAGES: Stage[] = [
  { view: "code", html: STARTER },
  { view: "preview", html: STARTER },
  { view: "code", html: UPDATED },
  { view: "preview", html: UPDATED },
]

/* Living preview: a calm autoplay of the primary state change (the
   editor cycles Code -> Preview while the markup gains a sentence).
   It pauses on hover/focus, hands over permanently on the first
   interaction, and stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function HtmlEditorDemo() {
  const [stage, setStage] = React.useState<Stage>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStage(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-lg gap-3">
      <HtmlEditor
        label="Announcement HTML"
        value={stage.html}
        view={stage.view}
        onValueChange={(html) => setStage((current) => ({ ...current, html }))}
        onViewChange={(view) => setStage((current) => ({ ...current, view }))}
      />
      <p aria-live="polite" className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Length
        <Badge variant="secondary" className="font-dotmatrix">
          {stage.html.length}
        </Badge>
        <span className="font-dotmatrix uppercase">{stage.view}</span>
      </p>
    </div>
  )
}
