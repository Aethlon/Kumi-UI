import * as React from "react"
import { TrainIcon as Train } from "@kumi/icons"
import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

interface AgentMetroStation {
  label: string
  time?: string
}

interface AgentMetroLine {
  agent: string
  color?: string
  stations: AgentMetroStation[]
}

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-emerald)",
]

const NAMED_COLORS: Record<string, string> = {
  brand: "var(--brand)",
  teal: "var(--brand)",
  azure: "var(--rx-sky)",
  sky: "var(--rx-sky)",
  violet: "var(--rx-violet)",
  amber: "var(--rx-amber)",
  rose: "var(--rx-rose)",
  emerald: "var(--rx-emerald)",
  cyan: "var(--rx-cyan)",
  lime: "var(--rx-lime)",
  orange: "var(--rx-orange)",
}

function resolveColor(color: string | undefined, index: number) {
  if (!color) return PALETTE[index % PALETTE.length]
  if (/^(#|var\(|rgb|oklch|hsl)/.test(color)) return color
  return NAMED_COLORS[color.toLowerCase()] ?? color
}

const TRAIN_KEYFRAMES = `@keyframes agent-metro-train-travel { from { transform: translateX(0); } to { transform: translateX(calc(100% - 0.75rem)); } }`

function AgentMetroMap({
  lines,
  title = "Agent metro map",
  live = false,
  className,
}: {
  lines: AgentMetroLine[]
  title?: string
  /** Keep the train travelling forever when the data is live. */
  live?: boolean
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const drawn = mounted || Boolean(reduceMotion)

  const labelLines = new Map<string, Set<number>>()
  lines.forEach((line, lineIndex) => {
    for (const station of line.stations) {
      const set = labelLines.get(station.label) ?? new Set<number>()
      set.add(lineIndex)
      labelLines.set(station.label, set)
    }
  })
  const interchanges = new Set(
    [...labelLines.entries()].filter(([, set]) => set.size > 1).map(([label]) => label),
  )

  return (
    <div
      data-slot="agent-metro-map"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <style>{TRAIN_KEYFRAMES}</style>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 items-center gap-2">
          <Train weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {lines.length} LINES · {interchanges.size}{" "}
          {interchanges.size === 1 ? "INTERCHANGE" : "INTERCHANGES"}
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {lines.map((line, lineIndex) => {
          const color = resolveColor(line.color, lineIndex)
          const count = line.stations.length
          const inset = count > 0 ? `${50 / count}%` : "0%"
          const duration = 7 + count * 1.25
          return (
            <div key={`${line.agent}-${lineIndex}`} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span
                  className="font-dotmatrix text-[0.65rem] tracking-widest uppercase"
                  style={{ color }}
                >
                  {line.agent}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {count} STATIONS
                </span>
              </div>

              <div className="relative">
                {count > 1 ? (
                  <svg
                    aria-hidden
                    data-slot="agent-metro-line"
                    className="absolute h-3 -translate-y-1/2"
                    style={{ left: inset, right: inset, top: "0.375rem" }}
                    viewBox="0 0 100 3"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="1.5"
                      x2="100"
                      y2="1.5"
                      pathLength={1}
                      stroke={color}
                      strokeWidth={3}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray={1}
                      strokeDashoffset={drawn ? 0 : 1}
                      style={{
                        transition: "stroke-dashoffset 600ms var(--ease-smooth)",
                      }}
                    />
                  </svg>
                ) : null}

                <div
                  aria-hidden
                  data-slot="agent-metro-train"
                  data-live={live || undefined}
                  className="pointer-events-none absolute h-3 -translate-y-1/2"
                  style={{ left: inset, right: inset, top: "0.375rem" }}
                >
                  <span
                    className="block h-full w-full"
                    style={
                      reduceMotion
                        ? { transform: "translateX(38%)" }
                        : live
                          ? {
                              animation: `agent-metro-train-travel ${duration}s var(--ease-smooth) infinite alternate`,
                              animationDelay: `-${lineIndex * 2.75}s`,
                            }
                          : {
                              animation: "agent-metro-train-travel 1.6s var(--ease-smooth) both",
                              animationDelay: `${Math.min(lineIndex * 120, 280)}ms`,
                            }
                    }
                  >
                    <span
                      className="block size-3 rounded-full ring-2 ring-background"
                      style={{ backgroundColor: color }}
                    />
                  </span>
                </div>

                <div className="relative flex">
                  {line.stations.map((station, stationIndex) => {
                    const isInterchange = interchanges.has(station.label)
                    return (
                      <div
                        key={`${station.label}-${stationIndex}`}
                        data-interchange={isInterchange || undefined}
                        title={
                          isInterchange ? `${station.label} — interchange` : station.label
                        }
                        className="flex min-w-0 flex-1 flex-col items-center gap-1"
                      >
                        <span
                          className="s02-pop-in flex h-3 items-center motion-reduce:animate-none"
                          style={{ animationDelay: `${Math.min(stationIndex * 40, 280)}ms` }}
                        >
                          {isInterchange ? (
                            <span
                              aria-hidden
                              className="flex size-3 items-center justify-center rounded-full bg-background ring-2 ring-foreground"
                            >
                              <span className="size-1.5 rounded-full bg-foreground" />
                            </span>
                          ) : (
                            <span
                              aria-hidden
                              className="size-3 shrink-0 rounded-full ring-2 ring-background"
                              style={{ backgroundColor: color }}
                            />
                          )}
                        </span>
                        <span className="w-full truncate text-center text-xs font-normal text-foreground">
                          {station.label}
                        </span>
                        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {station.time ?? ""}
                        </span>
                      </div>
                    )
                  })}
                </div>
                {count === 0 ? (
                  <p className="text-xs font-normal text-muted-foreground">No stations yet</p>
                ) : null}
              </div>
            </div>
          )
        })}
      </div>

      <div
        className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
        aria-label="Line legend"
      >
        {lines.map((line, lineIndex) => {
          const color = resolveColor(line.color, lineIndex)
          return (
            <span
              key={`${line.agent}-legend-${lineIndex}`}
              className="inline-flex items-center gap-1.5 text-xs font-normal text-foreground"
            >
              <span
                aria-hidden
                className="h-[3px] w-5 shrink-0 rounded-full"
                style={{ backgroundColor: color }}
              />
              {line.agent}
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                {line.stations.length}
              </span>
            </span>
          )
        })}
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span
            aria-hidden
            className="flex size-2.5 items-center justify-center rounded-full bg-background ring-2 ring-foreground"
          >
            <span className="size-1 rounded-full bg-foreground" />
          </span>
          INTERCHANGE
        </span>
      </div>
    </div>
  )
}

export { AgentMetroMap }
export type { AgentMetroLine, AgentMetroStation }
