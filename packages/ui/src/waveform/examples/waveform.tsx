import * as React from "react"
import { Waveform } from "@kumi/ui/waveform"

export default function WaveformDemo() {
  const [progress, setProgress] = React.useState(0.18)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 1) {
          setPlaying(false)
          return 1
        }
        return Math.min(1, value + 0.01)
      })
    }, 120)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <div className="grid w-full max-w-xl gap-3">
      <Waveform
        title="Voice note - take 3"
        duration={184}
        progress={progress}
        onProgressChange={setProgress}
        playing={playing}
        onPlayingChange={setPlaying}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {playing ? "Playing - click a bar to seek" : "Paused - press play or click a bar"}
      </p>
    </div>
  )
}
