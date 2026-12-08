import { AudioWaveform } from "@/components/ui/audio-waveform"

export default function AudioWaveformDemo() {
  return (
    <div className="grid gap-5">
      <AudioWaveform
        playing
        data={[0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.75, 0.45, 0.8, 0.55, 0.95, 0.5, 0.65, 0.85, 0.4, 0.6]}
      />
      <AudioWaveform data={[0.3, 0.5, 0.35, 0.6, 0.4, 0.55, 0.3, 0.5]} />
    </div>
  )
}
