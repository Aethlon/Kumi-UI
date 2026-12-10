import * as React from "react"

import { VoiceWaveformInput } from "@kumi/ui/voice-waveform-input"

export function VoiceWaveformInputExample() {
  const [last, setLast] = React.useState("Tap the mic — bars animate while recording.")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <VoiceWaveformInput
        bars={28}
        onStop={(seconds) => setLast(`Stopped after ${seconds}s — transcript would land here.`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {last}
      </p>
    </div>
  )
}

export default VoiceWaveformInputExample
