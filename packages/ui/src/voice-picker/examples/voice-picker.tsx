import * as React from "react"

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

/* The loop advances selection only: preview playback is internal to
   VoicePicker, so the readout mirrors it through onPreviewChange. */
const STEPS: { value: string }[] = [
  { value: "aria" },
  { value: "kenji" },
  { value: "lucia" },
  { value: "felix" },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function VoicePickerDemo() {
  const [value, setValue] = React.useState("aria")
  const [previewing, setPreviewing] = React.useState<string | null>(null)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STEPS.length
    const step = STEPS[stageRef.current]
    if (!step) return
    setValue(step.value)
  })
  const selected = VOICES.find((voice) => voice.id === value)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-3">
      <VoicePicker
        voices={VOICES}
        value={value}
        onValueChange={setValue}
        onPreviewChange={setPreviewing}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={`${value}-${previewing ?? "idle"}`} className="s02-overlay-in">
          {`SELECTED / ${selected?.name.toUpperCase() ?? "—"}`}
          {previewing
            ? ` · PREVIEWING / ${
                VOICES.find((voice) => voice.id === previewing)?.name.toUpperCase() ??
                "—"
              }`
            : ""}
        </span>
      </p>
    </div>
  )
}

export function VoicePickerEmptyExample() {
  return <VoicePicker voices={[]} emptyMessage="No voices installed yet." />
}
