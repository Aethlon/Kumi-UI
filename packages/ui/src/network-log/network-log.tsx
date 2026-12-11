import * as React from "react"
import {
  ChevronRightIcon as CaretRight,
  ListIcon as ListBullets,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { networkLogVariants, type NetworkLogVariantProps } from "./network-log.variants"
import type { NetworkLogFilter, NetworkLogProps } from "./network-log.types"

function statusDot(status: number) {
  if (status >= 200 && status < 300) return "bg-rx-emerald"
  if (status >= 300 && status < 400) return "bg-rx-sky"
  if (status >= 400 && status < 500) return "bg-rx-amber"
  if (status >= 500) return "bg-rx-rose"
  return "bg-muted-foreground"
}
function statusText(status: number) {
  if (status >= 200 && status < 300) return "text-rx-emerald"
  if (status >= 300 && status < 400) return "text-rx-sky"
  if (status >= 400 && status < 500) return "text-rx-amber"
  if (status >= 500) return "text-rx-rose"
  return "text-muted-foreground"
}
function inFilter(status: number, f: NetworkLogFilter) {
  if (f === "ALL") return true
  const bucket = Math.floor(status / 100)
  return `${bucket}xx` === f
}
function formatDuration(ms: number) { return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms` }
function formatSize(bytes?: number) {
  if (bytes === undefined) return "—"
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

const FILTERS: NetworkLogFilter[] = ["ALL", "2xx", "3xx", "4xx", "5xx"]

function NetworkLog({
  title = "Network Log",
  entries = [],
  emptyLabel = "No network activity yet.",
  onSelectEntry,
  className,
  variant,
  size = "md",
  ...props
}: NetworkLogProps & NetworkLogVariantProps) {
  const [filter, setFilter] = React.useState<NetworkLogFilter>("ALL")
  const [paused, setPaused] = React.useState(false)
  const [expandedId, setExpandedId] = React.useState<string | undefined>(undefined)
  const visible = entries.filter((e) => inFilter(e.status, filter))

  return (
    <div data-slot="network-log" className={cn(networkLogVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <ListBullets size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <span aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span aria-hidden="true" className={cn("size-2 rounded-full bg-rx-emerald transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", paused ? "bg-rx-amber" : "s02-breathe")} />
          {paused ? "PAUSED" : "LIVE"}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-pressed={paused}
          aria-label={paused ? "Resume live log" : "Pause live log"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <Play size={14} weight="light" aria-hidden="true" /> : <Pause size={14} weight="light" aria-hidden="true" />}
          <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
        </Button>
      </div>

      <div className="px-4">
        <div role="group" aria-label="Filter by status class" className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Button
              key={f}
              type="button"
              size="xs"
              variant={filter === f ? "default" : "ghost"}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className="font-dotmatrix text-xs"
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      <div className="px-3 pb-1">
        <div role="log" aria-label={title} aria-live={paused ? "off" : "polite"} className="flex max-h-80 flex-col gap-1 overflow-y-auto rounded-lg border border-border/35 bg-background/60 p-1.5">
          {visible.length === 0 ? (
            <p className="px-2 py-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            visible.map((entry) => {
              const expanded = expandedId === entry.id
              return (
                <div key={entry.id} data-expanded={expanded || undefined} className={cn("rounded-md transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", expanded && "bg-accent/60")}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`network-log-detail-${entry.id}`}
                    onClick={() => { setExpandedId(expanded ? undefined : entry.id); onSelectEntry?.(entry) }}
                    className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none sm:min-h-9"
                  >
                    <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", statusDot(entry.status))} />
                    <span className="w-12 shrink-0 font-dotmatrix text-xs text-foreground">{entry.method.toUpperCase()}</span>
                    <span title={entry.url} className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground/90">{entry.url}</span>
                    <span className={cn("shrink-0 font-dotmatrix text-xs", statusText(entry.status))}>{entry.status}</span>
                    <span className="hidden w-16 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground sm:block">{formatDuration(entry.durationMs)}</span>
                    <span className="hidden w-16 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground md:block">{entry.timestamp}</span>
                    <CaretRight size={13} weight="light" aria-hidden="true" className={cn("shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", expanded && "rotate-90")} />
                  </button>
                  {/* Inline reveal: grid-rows 0fr -> 1fr tweened open state;
                      detail stays mounted (inert while closed) so the close
                      animates instead of snapping away. */}
                  <div
                    id={`network-log-detail-${entry.id}`}
                    data-state={expanded ? "open" : "closed"}
                    inert={!expanded}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-[250ms] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      expanded ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                    <dl className="flex flex-wrap gap-x-4 gap-y-1 px-2 pb-2 pl-6">
                      <div className="flex gap-1.5"><dt className="text-xs font-normal text-muted-foreground">status</dt><dd className={cn("font-dotmatrix text-xs", statusText(entry.status))}>{entry.status}</dd></div>
                      <div className="flex gap-1.5"><dt className="text-xs font-normal text-muted-foreground">duration</dt><dd className="font-dotmatrix text-xs text-foreground">{formatDuration(entry.durationMs)}</dd></div>
                      <div className="flex gap-1.5"><dt className="text-xs font-normal text-muted-foreground">size</dt><dd className="font-dotmatrix text-xs text-foreground">{formatSize(entry.sizeBytes)}</dd></div>
                      <div className="flex gap-1.5"><dt className="text-xs font-normal text-muted-foreground">at</dt><dd className="font-dotmatrix text-xs text-foreground">{entry.timestamp}</dd></div>
                    </dl>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      <p aria-live="polite" className="px-4 pb-3.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={`${visible.length}/${entries.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
          {visible.length} OF {entries.length} ENTRIES
        </span>
      </p>
    </div>
  )
}

export { NetworkLog }
