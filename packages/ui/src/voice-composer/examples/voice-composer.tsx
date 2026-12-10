import * as React from "react"

import { VoiceComposer } from "@kumi/ui/voice-composer"

export default function VoiceComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [log, setLog] = React.useState<string[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <VoiceComposer
        onRecordingChange={(recording, seconds) => setLog((c) => [...c.slice(-2), recording ? "recording started" : `recording stopped at ${seconds}s`])}
        onSubmit={(text) => setSent((c) => [...c, text])}
      />
      <ul className="flex flex-col gap-1" aria-label="Voice activity">
        {[...log, ...sent.map((t) => `sent: ${t}`)].map((line, i) => (
          <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
        ))}
      </ul>
    </div>
  )
}
