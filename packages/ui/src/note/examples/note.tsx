import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Note } from "@kumi/ui/note"

type NoteVariant = "default" | "outline" | "quiet"

const VARIANTS: NoteVariant[] = ["default", "outline", "quiet"]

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

export default function NoteExample() {
  const [variant, setVariant] = React.useState<NoteVariant>("default")
  const [dismissedCount, setDismissedCount] = React.useState(0)
  const [noteKey, setNoteKey] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const loop = useLivingLoop(() =>
    setVariant((current) => VARIANTS[(VARIANTS.indexOf(current) + 1) % VARIANTS.length]),
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Note variant">
        {VARIANTS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => {
              setVariant(value)
              setDismissed(false)
              setNoteKey((key) => key + 1)
            }}
            className="min-h-11 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <Note
        key={`${variant}-${noteKey}`}
        variant={variant}
        title="Runs pause when idle"
        dismissible
        onDismiss={() => {
          setDismissedCount((count) => count + 1)
          setDismissed(true)
        }}
      >
        A paused run keeps its checkpoints. Resume it any time from the run row without losing
        context.
      </Note>
      {dismissed ? (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            setDismissed(false)
            setNoteKey((key) => key + 1)
          }}
          className="min-h-11 self-start sm:min-h-7"
        >
          Show note again
        </Button>
      ) : null}
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} - dismissed {dismissedCount}x
      </p>
    </div>
  )
}
