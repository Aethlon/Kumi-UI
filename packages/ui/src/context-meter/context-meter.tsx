import { cn } from "@kumi/utils"

function formatTokens(value: number) {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(value)
}

interface ContextSegment {
  label: string
  tokens: number
  color?: string
}

function ContextMeter({
  used,
  total,
  label = "Context",
  segments,
  className,
}: {
  used: number
  total: number
  label?: string
  segments?: ContextSegment[]
  className?: string
}) {
  const percent = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  const critical = percent >= 90
  const warning = !critical && percent >= 75
  const state = critical ? "critical" : warning ? "warning" : "ok"
  const stateWord = critical ? ", critical" : warning ? ", warning high" : ""

  return (
    <div
      data-slot="context-meter"
      data-state={state}
      data-percent={percent}
      className={cn("grid w-full max-w-sm gap-2", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-micro">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {formatTokens(used)} / {formatTokens(total)}
          <span
            className={cn(
              "transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              critical ? "text-rx-rose" : warning ? "text-rx-amber" : undefined,
            )}
          >
            {" "}
            · {percent}%
          </span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${percent}%${stateWord}`}
        aria-label={label}
        className="flex h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        {segments && segments.length > 0 ? (
          segments.map((segment) => (
            <span
              key={segment.label}
              title={`${segment.label}: ${formatTokens(segment.tokens)}`}
              className="h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{
                width: `${total > 0 ? (segment.tokens / total) * 100 : 0}%`,
                background: segment.color ?? "var(--brand)",
              }}
            />
          ))
        ) : (
          <span
            className={cn(
              "h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              critical ? "bg-rx-rose" : warning ? "bg-rx-amber" : "bg-brand",
            )}
            style={{ width: `${percent}%` }}
          />
        )}
      </div>
      {segments && segments.length > 0 ? (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {segments.map((segment) => (
            <span
              key={segment.label}
              className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: segment.color ?? "var(--brand)" }}
              />
              {segment.label}
              <span className="font-dotmatrix">{formatTokens(segment.tokens)}</span>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { ContextMeter }
export type { ContextSegment }
