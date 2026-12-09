import { useState } from "react"

import { SceneCard, type SceneCardStatus } from "@kumi/ui/scene-card"

export default function SceneCardDemo() {
  const [progress, setProgress] = useState(25)

  const status: SceneCardStatus =
    progress >= 100 ? "complete" : progress > 0 ? "in-progress" : "planned"

  function advance() {
    setProgress((current) => Math.min(100, current + 25))
  }

  return (
    <div className="w-full min-w-0">
      <SceneCard
        location="INT. HARBOUR KIOSK"
        timeLabel="08:42 — MORNING"
        sceneLabel="SCENE 04"
        timeOfDay="dawn"
        description="Mara collects the sealed letter before the ferry leaves; Elias keeps the kiosk lamp burning as the harbour wakes."
        characters={[
          { name: "Mara Vane", initials: "MV" },
          { name: "Elias Ro", initials: "ER" },
          { name: "Porter June", initials: "PJ" },
          { name: "Ferry captain", initials: "FC" },
        ]}
        status={status}
        progress={progress}
        actionLabel={progress >= 100 ? "Scene complete" : "Advance scene"}
        onAction={advance}
      />
    </div>
  )
}
