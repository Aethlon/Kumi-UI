import * as React from "react"

import { FileUpload } from "@kumi/ui/file-upload"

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

function makeFile(name: string, content: string, type: string) {
  return new File([content], name, { type })
}

function presetFiles(stage: number): File[] {
  const runbook = () => makeFile("runbook.md", "# Relay runbook\n".repeat(240), "text/markdown")
  const telemetry = () => makeFile("telemetry-export.json", '{"relay":"RELAY-0420"}'.repeat(40), "application/json")
  const hero = () => makeFile("hero.png", "png-bytes".repeat(300), "image/png")
  if (stage === 0) return []
  if (stage === 1) return [runbook()]
  if (stage === 2) return [runbook(), telemetry()]
  return [runbook(), telemetry(), hero()]
}

export default function FileUploadDemo() {
  const [stage, setStage] = React.useState(0)
  const [files, setFiles] = React.useState<File[]>(() => presetFiles(0))
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % 4
    setStage(next)
    setFiles(presetFiles(next))
  })
  return (
    <div {...loop} className="w-full max-w-md">
      <FileUpload
        label="Drop reference files here"
        description="PNG, PDF or text - up to 25 MB each"
        files={files}
        onFilesChange={setFiles}
      />
    </div>
  )
}
