import { useState } from "react"

import { VoicePicker, type VoicePickerVoice } from "@kumi/ui/voice-picker"

const VOICES: VoicePickerVoice[] = [
  {
    id: "aria",
    name: "Aria",
    language: "en-US",
    languageLabel: "English (US)",
    gender: "Female",
    style: "Warm",
  },
  {
    id: "kenji",
    name: "Kenji",
    language: "ja-JP",
    languageLabel: "Japanese (Japan)",
    gender: "Male",
    style: "Calm",
  },
  {
    id: "lucia",
    name: "Lucia",
    language: "es-ES",
    languageLabel: "Spanish (Spain)",
    gender: "Female",
    style: "Bright",
    tags: ["Narrator"],
  },
  {
    id: "felix",
    name: "Felix",
    language: "de-DE",
    languageLabel: "German (Germany)",
    gender: "Male",
    style: "Crisp",
    tags: ["Announcer"],
  },
]

export default function VoicePickerDemo() {
  const [value, setValue] = useState("aria")
  const [previewing, setPreviewing] = useState<string | null>(null)
  const selected = VOICES.find((voice) => voice.id === value)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <VoicePicker
        voices={VOICES}
        value={value}
        onValueChange={setValue}
        onPreviewChange={setPreviewing}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`SELECTED / ${selected?.name.toUpperCase() ?? "—"}`}
        {previewing
          ? ` · PREVIEWING / ${
              VOICES.find((voice) => voice.id === previewing)?.name.toUpperCase() ??
              "—"
            }`
          : ""}
      </p>
    </div>
  )
}

export function VoicePickerEmptyExample() {
  return <VoicePicker voices={[]} emptyMessage="No voices installed yet." />
}
