import { cn } from "@kumi/utils"

function AudioWaveform({
  data,
  playing = false,
  label = "Audio waveform",
  className,
}: {
  data: number[]
  playing?: boolean
  label?: string
  className?: string
}) {
  const max = Math.max(...data, 1)

  return (
    <div
      data-slot="audio-waveform"
      data-playing={playing || undefined}
      role="img"
      aria-label={`${label}, ${playing ? "playing" : "paused"}`}
      className={cn(
        "s02-pop-in flex h-16 w-full max-w-md items-center gap-1 motion-reduce:animate-none",
        className,
      )}
    >
      {data.map((value, index) => (
        <span
          key={index}
          aria-hidden
          className={cn(
            "w-1.5 shrink-0 rounded-full transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            playing ? "s02-breathe bg-brand" : "bg-muted-foreground/60",
          )}
          style={{
            height: `${Math.max(8, (value / max) * 100)}%`,
            animationDelay: playing ? `${(index % 8) * 90}ms` : undefined,
          }}
        />
      ))}
    </div>
  )
}

export { AudioWaveform }
