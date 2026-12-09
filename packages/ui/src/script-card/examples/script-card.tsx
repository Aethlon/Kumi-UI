import { useState } from "react"

import { ScriptCard, type ScriptCardStatus } from "@kumi/ui/script-card"

const ORDER: ScriptCardStatus[] = ["draft", "review", "ready", "shooting"]

export default function ScriptCardDemo() {
  const [status, setStatus] = useState<ScriptCardStatus>("review")

  function advance() {
    const index = ORDER.indexOf(status)
    setStatus(ORDER[(index + 1) % ORDER.length])
  }

  return (
    <div className="w-full min-w-0">
      <ScriptCard
        sceneHeading="INT. HARBOUR KIOSK — DAWN"
        status={status}
        runtime="02:40"
        shotCount={6}
        actionLabel="Advance status"
        onAction={advance}
        lines={[
          { speaker: "MARA", line: "You kept the light on. For me?" },
          {
            speaker: "ELIAS",
            direction: "quietly",
            line: "Somebody has to watch the boats come in.",
          },
          { speaker: "MARA", line: "Then watch this one leave." },
        ]}
      />
    </div>
  )
}
