import * as React from "react"

import { TagEditor } from "@kumi/ui/tag-editor"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const STAGES: string[][] = [
  ["telemetry", "review"],
  ["telemetry", "review", "runtime"],
  ["review", "hotfix"],
  ["telemetry"],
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

export default function TagEditorDemo() {
  const [tags, setTags] = React.useState<string[]>(STAGES[0])
  const [disabled, setDisabled] = React.useState(false)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setTags(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <TagEditor
        label="Release tags"
        value={tags}
        onValueChange={setTags}
        disabled={disabled}
        maxTags={6}
        suggestions={["runtime", "ui", "hotfix"]}
        placeholder="Type a tag, press Enter"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" className="min-h-11 touch-manipulation active:scale-[0.98] sm:min-h-9" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Saved
          <Badge variant="secondary" className="font-dotmatrix">
            {tags.join(", ") || "none"}
          </Badge>
        </span>
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Hold a tag chip to reveal a remove confirm; each x always works.
      </p>
    </div>
  )
}
