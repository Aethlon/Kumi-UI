import * as React from "react"

import { CodeEditorInput } from "@kumi/ui/code-editor-input"

const STAGES: string[] = [
  "export function greet(name: string) {\n  return `hello ${name}`\n}",
  "export function greet(name: string) {\n  const message = `hello ${name}`\n  return message.toUpperCase()\n}",
  "const seats = 12\nconst price = 45\nconst total = seats * price",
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

export default function CodeEditorInputDemo() {
  const [code, setCode] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCode(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-lg gap-3">
      <CodeEditorInput label="Snippet" language="ts" value={code} onValueChange={setCode} />
    </div>
  )
}
