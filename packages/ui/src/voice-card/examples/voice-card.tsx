import * as React from "react"

import { VoiceCard } from "@kumi/ui/voice-card"

const VOICES = [
  {
    name: "Aria Lane",
    language: "English · US",
    style: "Warm narrator",
    sampleRate: 44100,
    previewDuration: "00:12",
    disabled: false,
  },
  {
    name: "Kenji Sato",
    language: "Japanese · JP",
    style: "Calm explainer",
    sampleRate: 48000,
    previewDuration: "00:09",
    disabled: false,
  },
  {
    name: "Sofia Reyes",
    language: "Spanish · ES",
    style: "Bright support",
    sampleRate: 22050,
    previewDuration: "00:07",
    disabled: true,
  },
] as const

/* Controlled demo: only one voice previews at a time, and selecting a
   voice moves the brand ring. The dotmatrix line mirrors the live state. */
export default function VoiceCardDemo() {
  const [selected, setSelected] = React.useState("Aria Lane")
  const [playing, setPlaying] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-2xl flex-col items-stretch gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {VOICES.map((voice) => (
          <VoiceCard
            key={voice.name}
            name={voice.name}
            language={voice.language}
            voiceStyle={voice.style}
            sampleRate={voice.sampleRate}
            previewDuration={voice.previewDuration}
            disabled={voice.disabled}
            selected={selected === voice.name}
            playing={playing === voice.name}
            onSelectionChange={(next) => setSelected(next ? voice.name : "")}
            onPreviewToggle={(next) => setPlaying(next ? voice.name : null)}
          />
        ))}
      </div>
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        SELECTED / {selected ? selected.toUpperCase() : "NONE"} · PREVIEW /{" "}
        {playing ? playing.toUpperCase() : "IDLE"}
      </p>
    </div>
  )
}
