import * as React from "react"
import { MicrophoneIcon as Microphone } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { voiceComposerVariants, type VoiceComposerVariantProps } from "./voice-composer.variants"
import type { VoiceComposerProps } from "./voice-composer.types"

function formatElapsed(total: number) {
  const seconds = Math.max(0, Math.floor(total))
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`
}

function VoiceComposer({
  className, variant, size, value, defaultValue, placeholder = "Message, or tap the mic and talk\u2026",
  disabled = false, onValueChange, onSubmit, onRecordingChange, recording: controlledRecording, defaultRecording = false, id,
}: VoiceComposerProps & VoiceComposerVariantProps) {
  const [internalRecording, setInternalRecording] = React.useState(defaultRecording)
  const recording = controlledRecording ?? internalRecording
  const [elapsed, setElapsed] = React.useState(0)
  const [tick, setTick] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const listener = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])

  React.useEffect(() => {
    if (!recording) {
      setElapsed(0)
      return
    }
    const second = window.setInterval(() => setElapsed((e) => e + 1), 1000)
    const frame = reducedMotion ? undefined : window.setInterval(() => setTick((t) => t + 1), 160)
    return () => {
      window.clearInterval(second)
      if (frame) window.clearInterval(frame)
    }
  }, [recording, reducedMotion])

  function toggle() {
    const next = !recording
    setInternalRecording(next)
    if (next) setElapsed(0)
    onRecordingChange?.(next, next ? 0 : elapsed)
  }

  function submit(text: string) {
    if (recording) setInternalRecording(false)
    onSubmit?.(text)
  }

  const bars = Array.from({ length: 24 }, (_, i) => {
    const base = 0.35 + 0.4 * Math.abs(Math.sin(i * 1.7))
    const wave = reducedMotion || !recording ? 0 : 0.35 * Math.sin(tick * 0.9 + i * 0.8)
    return Math.min(1, Math.max(0.12, base + wave))
  })

  return (
    <div
      id={id}
      data-slot="voice-composer"
      data-state={recording ? "recording" : "idle"}
      className={cn(voiceComposerVariants({ variant, size }), className)}
    >
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={submit}
        placeholder={placeholder}
        disabled={disabled}
        attachments={
          <div className="flex min-w-0 flex-col gap-1.5 px-1">
            <div
              aria-hidden
              data-recording={recording || undefined}
              data-state={recording ? "recording" : "idle"}
              className="flex h-8 min-w-0 items-center gap-[3px]"
            >
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={cn("w-1 shrink-0 rounded-full transition-[height,background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", recording ? "bg-rx-rose" : "bg-muted-foreground/40")}
                  style={{ height: `${Math.round(h * 100)}%` }}
                />
              ))}
            </div>
            <p role="status" aria-live="polite" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
              <span
                key={recording ? "recording" : "idle"}
                className="inline-block s02-pop-in"
                style={{ animationDuration: "var(--duration-micro)" }}
              >
                {recording ? `RECORDING ${formatElapsed(elapsed)}` : "MIC IDLE \u00b7 TAP MIC TO RECORD"}
              </span>
            </p>
          </div>
        }
        leftActions={
          <Button
            type="button" variant={recording ? "secondary" : "ghost"} size="icon-sm"
            aria-label={recording ? "Stop voice input" : "Start voice input"} aria-pressed={recording}
            disabled={disabled} onClick={toggle}
            className={cn("max-sm:min-h-11 max-sm:min-w-11 shrink-0", recording ? "text-rx-rose" : "text-muted-foreground")}
          >
            <Microphone size={15} weight="light" aria-hidden />
          </Button>
        }
        footer={<span className="truncate">{recording ? "SPEAK NOW \u00b7 ENTER SENDS THE TEXT" : "ENTER TO SEND \u00b7 SHIFT+ENTER NEW LINE"}</span>}
      />
    </div>
  )
}

export { VoiceComposer }
