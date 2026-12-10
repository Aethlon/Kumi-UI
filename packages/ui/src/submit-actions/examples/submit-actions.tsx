import * as React from "react"

import { SubmitActions } from "@kumi/ui/submit-actions"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

/* Living preview: runs the publish cycle on a calm cadence so the label
   crossfade and status tween are visible. It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. */
export default function SubmitActionsDemo() {
  const [status, setStatus] = React.useState("Unsaved changes")
  const [loading, setLoading] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  const [saves, setSaves] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(0)
  const timer = React.useRef<number | undefined>(undefined)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const loop = window.setInterval(() => {
      stepRef.current += 1
      if (stepRef.current % 2 === 1) {
        setLoading(true)
        setStatus("Publishing…")
      } else {
        setLoading(false)
        setStatus("Published just now")
        setSaves((value) => value + 1)
      }
    }, 2600)
    return () => window.clearInterval(loop)
  }, [paused, handedOver, reduceMotion])

  function submit() {
    setLoading(true)
    setStatus("Submitting…")
    timer.current = window.setTimeout(() => {
      setLoading(false)
      setStatus("Submitted just now")
      setSaves((value) => value + 1)
    }, 800)
  }
  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <SubmitActions
        submitLabel="Publish"
        secondaryLabel="Save draft"
        status={status}
        loading={loading}
        disabled={disabled}
        onSubmit={submit}
        onSecondary={() => setStatus("Draft saved")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={loading} onClick={() => setLoading((v) => !v)}>
          {loading ? "Stop loading" : "Simulate loading"}
        </Button>
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable actions" : "Disable actions"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Published
          <Badge variant="secondary" className="font-dotmatrix">
            {saves}
          </Badge>
        </span>
      </div>
    </div>
  )
}
