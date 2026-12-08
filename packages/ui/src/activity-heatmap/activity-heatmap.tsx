import { cn } from "@kumi/utils"

function levelColor(level: number) {
  if (level <= 0) return "var(--muted)"
  if (level === 1) return "color-mix(in srgb, var(--brand) 30%, transparent)"
  if (level === 2) return "color-mix(in srgb, var(--brand) 55%, transparent)"
  if (level === 3) return "color-mix(in srgb, var(--brand) 80%, transparent)"
  return "var(--brand)"
}

function ActivityHeatmap({
  levels,
  totalLabel,
  className,
}: {
  levels?: number[]
  totalLabel?: string
  className?: string
}) {
  const cells =
    levels ??
    Array.from({ length: 52 * 7 }, (_, index) => {
      const wave = Math.sin(index / 17) * 1.6 + 1.6
      const pseudo = ((index * 37) % 11) / 3
      return Math.max(0, Math.min(4, Math.round(wave + pseudo - 1)))
    })
  const total = cells.reduce((sum, level) => sum + level * 3, 0)

  return (
    <div data-slot="activity-heatmap" className={cn("flex w-full max-w-xl flex-col gap-2.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Activity</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {totalLabel ?? `${total.toLocaleString("en-US")} CONTRIBUTIONS`}
        </p>
      </div>
      <div
        role="img"
        aria-label={`${total} contributions in the last year`}
        className="grid w-fit grid-flow-col grid-rows-7 gap-[3px]"
      >
        {cells.map((level, index) => (
          <span
            key={index}
            title={`${level * 3} contributions`}
            className="s02-pop-in size-2.5 origin-center rounded-[3px] transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-125"
            style={{
              background: levelColor(level),
              animationDelay: `${(index % 52) * 24}ms`,
              transformOrigin: "center",
            }}
          />
        ))}
      </div>
      <div className="flex items-center gap-1.5 self-end font-dotmatrix text-[0.6rem] text-muted-foreground">
        LESS
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            aria-hidden
            className="size-2.5 rounded-[3px]"
            style={{ background: levelColor(level) }}
          />
        ))}
        MORE
      </div>
    </div>
  )
}

export { ActivityHeatmap }
