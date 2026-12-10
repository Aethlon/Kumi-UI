import * as React from "react"

import { WorkerPanel } from "@kumi/ui/worker-panel"

export default function WorkerPanelExample() {
  const [paused, setPaused] = React.useState(false)
  const [viewed, setViewed] = React.useState("")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <WorkerPanel
        worker={{
          name: "Builder",
          role: "Implementation · settings surface",
          status: "running",
          task: {
            title: "Wire the theme toggles",
            detail: "settings.tsx · 2 files",
            progress: 62,
            elapsed: "03:12",
          },
          metrics: [
            { label: "Elapsed", value: "03:12" },
            { label: "Steps", value: "3 / 5" },
            { label: "Tool calls", value: 14 },
            { label: "Cost", value: "$0.42" },
          ],
          capabilities: ["TypeScript", "Vitest", "Tailwind"],
        }}
        paused={paused}
        onPausedChange={setPaused}
        onViewTask={(task) => setViewed(task.title)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {viewed ? `Viewing · ${viewed}` : paused ? "Builder · paused" : "Builder · running"}
      </p>
    </div>
  )
}
