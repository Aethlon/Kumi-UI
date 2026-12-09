import * as React from "react"

import { GenerationCard } from "@kumi/ui/generation-card"
import { Button } from "@kumi/ui/button"
import { Progress } from "@kumi/ui/progress"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  tone: "sky" | "emerald" | "violet" | "amber" | "rose"
}

function GenerationCardExample() {
  const v = useDemoValues<Values>("generation-card")
  const [status, setStatus] = React.useState<"ready" | "loading" | "failed">("ready")
  const [selected, setSelected] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [action, setAction] = React.useState("")

  React.useEffect(() => {
    if (status !== "loading") return
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id)
          setStatus("ready")
          return 100
        }
        return p + 20
      })
    }, 450)
    return () => window.clearInterval(id)
  }, [status])

  function regenerate() {
    setProgress(0)
    setStatus("loading")
    setAction("Regenerating…")
  }

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <GenerationCard
        prompt="paper origami fox on a sunlit desk, soft shadows"
        seed={42107}
        model="Illustrious XL"
        styleLabel="Photographic"
        variant={v.variant}
        tone={v.tone}
        status={status}
        progress={progress}
        selected={selected}
        onSelect={() => setSelected((s) => !s)}
        onUpscale={() => setAction("Upscale queued — 2× (2048px)")}
        onVary={regenerate}
        onDownload={() => setAction("Download started: seed-42107.png")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={regenerate}>Regenerate</Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => { setStatus("failed"); setAction("Generation failed — try again") }}>
          Simulate failure
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => { setStatus("ready"); setProgress(0); setAction("") }}>
          Reset
        </Button>
      </div>
      {status === "loading" ? <Progress value={progress} aria-label="Regeneration progress" /> : null}
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CLICK THE IMAGE TO SELECT · ICONS UPSCALE / VARY / DOWNLOAD"}
      </p>
    </div>
  )
}

export { GenerationCardExample }
export default GenerationCardExample
