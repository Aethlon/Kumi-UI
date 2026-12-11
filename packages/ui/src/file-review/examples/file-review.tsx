import * as React from "react"

import { FileReview, type FileReviewItem } from "@kumi/ui/file-review"
import { Badge } from "@kumi/ui/badge"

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

const BASE: FileReviewItem[] = [
  { id: "f1", name: "runbook.md", meta: "12 KB / markdown" },
  { id: "f2", name: "telemetry-export.json", meta: "248 KB / json" },
  { id: "f3", name: "hero.png", meta: "1.2 MB / image" },
]

const PRESETS: FileReviewItem[][] = [
  BASE,
  [{ ...BASE[0], status: "approved" }, BASE[1], BASE[2]],
  [
    { ...BASE[0], status: "approved" },
    { ...BASE[1], status: "rejected" },
    BASE[2],
  ],
  [
    { ...BASE[0], status: "approved" },
    { ...BASE[1], status: "rejected" },
    { ...BASE[2], status: "approved" },
  ],
]
const LAST_LABELS = ["none", "runbook.md: approved", "telemetry-export.json: rejected", "hero.png: approved"] as const

export default function FileReviewDemo() {
  const [stage, setStage] = React.useState(0)
  const [files, setFiles] = React.useState<FileReviewItem[]>(PRESETS[0])
  const [last, setLast] = React.useState<string>(LAST_LABELS[0])
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setFiles(PRESETS[next])
    setLast(LAST_LABELS[next])
  })
  return (
    <div {...loop} className="grid w-full max-w-lg gap-3">
      <FileReview
        label="Uploads"
        value={files}
        onValueChange={setFiles}
        onStatusChange={(item, status) => setLast(`${item.name}: ${status}`)}
      />
      <p className="flex flex-wrap items-center gap-2 text-xs font-normal text-muted-foreground">
        Last decision
        <Badge variant="secondary" className="font-dotmatrix">
          {last}
        </Badge>
      </p>
    </div>
  )
}
