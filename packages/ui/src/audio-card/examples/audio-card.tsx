import { AudioCard } from "@kumi/ui/audio-card"
import { useDemoValues } from "@kumi/ui/playground"

const voiceWaveform = Array.from({ length: 48 }, (_, i) => {
  const swell = 0.45 + 0.35 * Math.abs(Math.sin(i * 0.55))
  const jitter = 0.12 * Math.abs(Math.cos(i * 1.7))
  return Math.min(1, Math.max(0.12, swell + jitter - 0.05))
})

const musicWaveform = Array.from({ length: 40 }, (_, i) => {
  const beat = i % 8 < 2 ? 0.9 : 0.45
  const drift = 0.2 * Math.abs(Math.sin(i * 0.4))
  return Math.min(1, Math.max(0.1, beat + drift - 0.15))
})

export function AudioCardExample() {
  const v = useDemoValues<{
    variant: "default" | "muted" | "quiet"
    disabled: boolean
  }>("audio-card")

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <AudioCard
        title="Standup recap — Tuesday"
        subtitle="Recorded in the product sync"
        kind="Voice note"
        variant={v.variant}
        disabled={v.disabled}
        waveform={voiceWaveform}
        duration={96}
      />
      <AudioCard
        title="Generated sting, variant B"
        subtitle="Opening ident for the launch cut"
        kind="Generated"
        variant="muted"
        waveform={musicWaveform}
        duration={64}
        defaultCurrentTime={42}
      />
      <AudioCard
        title="Archived board audio"
        kind="Track"
        variant="quiet"
        waveform={musicWaveform}
        duration={128}
        disabled
      />
    </div>
  )
}

export default AudioCardExample
