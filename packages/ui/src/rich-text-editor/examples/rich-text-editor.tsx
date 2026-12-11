import * as React from "react"

import { RichTextEditor } from "@kumi/ui/rich-text-editor"

const SNIPPETS = [
  "<p>Welcome aboard. <strong>Read the notes</strong> before the kickoff.</p>",
  "<p>Agenda: <em>ship the forms upgrade</em>, then review the telemetry.</p>",
  "<ul><li>Confirm the 390px layout</li><li>Check reduced motion</li></ul>",
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function RichTextEditorDemo() {
  const [text, setText] = React.useState(SNIPPETS[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SNIPPETS.length
    setText(SNIPPETS[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-lg gap-3">
      <RichTextEditor label="Welcome note" value={text} onValueChange={setText} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        NOTE TEXT · {text.length} CHARS
      </p>
    </div>
  )
}
