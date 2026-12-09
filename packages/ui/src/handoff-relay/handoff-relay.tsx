import * as React from "react"
import { ArrowCounterClockwise, Pause, Play } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface RelayHop {
  id: string
  agent: string
  role: string
  log: string
  duration?: string
}

function initials(name: string) {
  return name.slice(0, 2).toUpperCase()
}

function HandoffRelay({
  hops,
  title = "Handoff relay",
  className,
}: {
  hops: RelayHop[]
  title?: string
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    if (!playing || hops.length < 2) return
    const timer = window.setInterval(() => {
      setActiveIndex((idx) => {
        if (idx >= hops.length - 1) {
          setPlaying(false)
          return idx
        }
        return idx + 1
      })
    }, 850)
    return () => window.clearInterval(timer)
  }, [playing, hops.length])

  return (
    <section
      data-slot="handoff-relay"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div className="flex items-center gap-1.5">
          <Button
            size="xs"
            variant="ghost"
            onClick={() => {
              setPlaying(false)
              setActiveIndex(0)
            }}
            aria-label="Reset relay"
          >
            <ArrowCounterClockwise size={13} weight="light" />
          </Button>
          <Button
            size="xs"
            variant="secondary"
            onClick={() => {
              if (!playing && activeIndex >= hops.length - 1) setActiveIndex(0)
              setPlaying((p) => !p)
            }}
            className="gap-1"
          >
            {playing ? <Pause size={12} weight="light" /> : <Play size={12} weight="light" />}
            {playing ? "Pause" : "Replay"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {hops.map((hop, idx) => {
          const passed = idx < activeIndex
          const current = idx === activeIndex
          return (
            <button
              key={hop.id}
              type="button"
              aria-pressed={current}
              onClick={() => {
                setPlaying(false)
                setActiveIndex(idx)
              }}
              className={cn(
                "flex flex-col gap-1.5 rounded-xl p-2.5 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                current
                  ? "bg-muted/80 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent)]"
                  : passed
                    ? "bg-muted/50"
                    : "bg-muted/25 opacity-60",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-md font-dotmatrix text-[0.65rem]",
                    current
                      ? "bg-foreground text-background"
                      : "bg-card text-foreground",
                  )}
                >
                  {initials(hop.agent)}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {hop.duration ?? `0${idx + 1}`}
                </span>
              </div>
              <p className="truncate text-xs font-normal text-foreground">{hop.agent}</p>
              <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
                {hop.role}
              </p>
            </button>
          )
        })}
      </div>

      <ol className="grid gap-1 font-dotmatrix text-xs">
        {hops.slice(0, activeIndex + 1).map((hop, idx) => (
          <li
            key={hop.id}
            className="s02-pop-in flex items-baseline gap-2.5 rounded-lg bg-muted/35 px-3 py-1.5 text-muted-foreground"
          >
            <span className="text-foreground">0{idx + 1}</span>
            <span className="shrink-0 text-foreground">{hop.agent}</span>
            <span className="min-w-0 flex-1 truncate">{hop.log}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export { HandoffRelay }
export type { RelayHop }
