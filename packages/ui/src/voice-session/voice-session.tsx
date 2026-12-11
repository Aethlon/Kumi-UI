import * as React from "react"
import { PhoneDisconnectIcon as PhoneDisconnect } from "@kumi/icons"

import { AudioWaveform } from "../audio-waveform/audio-waveform"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface VoiceSessionTranscriptLine {
  speaker: "user" | "agent"
  text: string
  time?: string
}

type VoiceSessionLine = VoiceSessionTranscriptLine
type VoiceTranscriptLine = VoiceSessionTranscriptLine

interface VoiceSessionLatency {
  asr?: string | number
  llm?: string | number
  tts?: string | number
}

const USER_WAVE = [
  0.35, 0.6, 0.45, 0.8, 0.55, 0.9, 0.5, 0.7, 0.42, 0.75, 0.58, 0.85, 0.48, 0.66,
  0.4, 0.72, 0.52, 0.62,
]

const AGENT_WAVE = [
  0.5, 0.72, 0.6, 0.95, 0.68, 0.82, 0.55, 0.9, 0.62, 1, 0.7, 0.85, 0.58, 0.78,
  0.52, 0.88, 0.66, 0.74,
]

function formatLatency(value: string | number | undefined): string {
  if (value === undefined || value === "") return "—"
  if (typeof value === "number") return `${value}ms`
  return value
}

function formatGap(gap: string | number): string {
  if (typeof gap === "number") return `${gap}ms`
  return gap
}

function VoiceSession({
  transcript,
  latency,
  onEnd,
  active = true,
  gap = 380,
  title = "Voice session",
  className,
}: {
  transcript: VoiceSessionTranscriptLine[]
  latency?: VoiceSessionLatency
  onEnd?: () => void
  active?: boolean
  /** pause between the user and agent waves, in ms or a ready label */
  gap?: string | number
  title?: string
  className?: string
}) {
  const [ended, setEnded] = React.useState(false)
  const isActive = active && !ended

  function handleEnd() {
    setEnded(true)
    onEnd?.()
  }

  return (
    <section
      data-slot="voice-session"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isActive ? "bg-brand s02-breathe" : "bg-muted-foreground/50",
            )}
          />
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <span
            key={isActive ? "live" : "ended"}
            className="s02-overlay-in font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
          >
            {isActive ? "Live" : "Ended"}
          </span>
        </div>

        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          ASR{" "}
          <span className="text-foreground">{formatLatency(latency?.asr)}</span>
          {" · "}LLM{" "}
          <span className="text-foreground">{formatLatency(latency?.llm)}</span>
          {" · "}TTS{" "}
          <span className="text-foreground">{formatLatency(latency?.tts)}</span>
        </p>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleEnd}
          disabled={!isActive}
          className="ml-auto min-h-11 shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive sm:min-h-9"
        >
          <PhoneDisconnect size={14} weight="light" aria-hidden />
          End call
        </Button>
      </div>

      <div className="grid gap-2">
        <div className="flex items-center gap-3">
          <span className="text-micro w-14 shrink-0">You</span>
          <AudioWaveform
            data={USER_WAVE}
            playing={false}
            label="User voice waveform"
            className="h-10 max-w-none flex-1"
          />
        </div>

        <div className="flex items-center gap-3" aria-label={`Gap ${formatGap(gap)}`}>
          <span className="w-14 shrink-0" aria-hidden />
          <span aria-hidden className="h-px flex-1 bg-border/50" />
          <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase tabular-nums">
            {`GAP ${formatGap(gap)}`}
          </span>
          <span aria-hidden className="h-px flex-1 bg-border/50" />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-micro w-14 shrink-0">Agent</span>
          <AudioWaveform
            data={AGENT_WAVE}
            playing={isActive}
            label="Agent voice waveform"
            className="h-10 max-w-none flex-1"
          />
        </div>
      </div>

      {transcript.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">No speech yet.</p>
      ) : (
        <ol aria-label="Transcript" className="grid gap-2.5">
          {transcript.map((line, index) => (
            <li
              key={`${line.speaker}-${line.time ?? index}-${index}`}
              className="s02-pop-in flex items-start gap-3"
              style={{ animationDelay: `${Math.min(index * 120, 240)}ms` }}
            >
              <span
                className={cn(
                  "w-14 shrink-0 pt-0.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase",
                  line.speaker === "agent"
                    ? "text-brand"
                    : "text-muted-foreground",
                )}
              >
                {line.speaker === "agent" ? "Agent" : "You"}
              </span>
              <p className="min-w-0 flex-1 text-sm font-normal text-foreground">
                {line.text}
              </p>
              {line.time ? (
                <span className="shrink-0 pt-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {line.time}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export { VoiceSession }
export type {
  VoiceSessionLatency,
  VoiceSessionLine,
  VoiceSessionTranscriptLine,
  VoiceTranscriptLine,
}
