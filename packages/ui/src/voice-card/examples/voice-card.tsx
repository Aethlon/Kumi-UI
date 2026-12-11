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

const PREVIEW_STEPS: (string | null)[] = [null, "Aria Lane", "Kenji Sato"]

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

/* Controlled demo: only one voice previews at a time, and selecting a
   voice moves the brand ring. The dotmatrix line mirrors the live state. */
export default function VoiceCardDemo() {
  const [selected, setSelected] = React.useState("Aria Lane")
  const [playing, setPlaying] = React.useState<string | null>(null)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PREVIEW_STEPS.length
    setPlaying(PREVIEW_STEPS[stageRef.current] ?? null)
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full max-w-2xl flex-col items-stretch gap-3"
    >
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
        <span
          key={`${selected}-${playing ?? "idle"}`}
          className="s02-overlay-in"
        >
          SELECTED / {selected ? selected.toUpperCase() : "NONE"} · PREVIEW /{" "}
          {playing ? playing.toUpperCase() : "IDLE"}
        </span>
      </p>
    </div>
  )
}
