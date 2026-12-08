import { cn } from "@/lib/utils"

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
      role="img"
      aria-label={label}
      className={cn("flex h-16 w-full max-w-md items-center gap-1", className)}
    >
      {data.map((value, index) => (
        <span
          key={index}
          aria-hidden
          className={cn(
            "w-1.5 shrink-0 rounded-full",
            playing ? "s02-breathe bg-brand" : "bg-muted-foreground/60",
          )}
          style={{
            height: `${Math.max(8, (value / max) * 100)}%`,
            animationDelay: playing ? `${index * 90}ms` : undefined,
          }}
        />
      ))}
    </div>
  )
}

export { AudioWaveform }
