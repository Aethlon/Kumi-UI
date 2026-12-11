import * as React from "react"

import { MessageEditor } from "@kumi/ui/message-editor"

const TEXTS = [
  "Make the settings page more minimal using our design system.",
  "Make the settings page more minimal using our design system and tokens.",
  "Make the settings page calmer: fewer panels, clearer hierarchy.",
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
    engaged,
    paused,
    reduced,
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

export default function MessageEditorDemo() {
  const [text, setText] = React.useState<string>(TEXTS[0])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % TEXTS.length
    setText(TEXTS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 max-w-md gap-3">
      <MessageEditor
        initialValue={text}
        onSave={(value) => {
          loop.handOver()
          setText(value)
        }}
        onCancel={() => loop.handOver()}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SAVED / {text.length} CHARS
      </p>
    </div>
  )
}
