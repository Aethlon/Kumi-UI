import * as React from "react"

import { LogFilterBar } from "../log-filter-bar/log-filter-bar"
import { LogRow } from "../log-row/log-row"
import { LogSearch } from "../log-search/log-search"
import { Switch } from "../switch/switch"
import { cn } from "@kumi/utils"

import { logViewerProVariants, type LogViewerProVariantProps } from "./log-viewer-pro.variants"
import type { LogViewerProLevel, LogViewerProProps } from "./log-viewer-pro.types"

const ALL_LEVELS: LogViewerProLevel[] = ["debug", "info", "success", "warn", "error"]

/*
 * LogViewerPro — the working log viewer: multi-level filter chips
 * (LogFilterBar), search with match navigation + highlighting
 * (LogSearch + LogRow), and a word-wrap toggle, over internally
 * scrolling rows. The shipped LogViewer is the simple snapshot:
 * one segmented level filter, no search, no wrap control.
 */
function LogViewerPro({
  lines,
  title = "Logs",
  levels,
  defaultLevels,
  onLevelsChange,
  wrap,
  defaultWrap = false,
  onWrapChange,
  emptyText = "No log lines match the current filters.",
  variant,
  size,
  className,
  ...props
}: LogViewerProProps & LogViewerProVariantProps) {
  const wrapId = React.useId()
  const [internalLevels, setInternalLevels] = React.useState<LogViewerProLevel[]>(defaultLevels ?? ALL_LEVELS)
  const [internalWrap, setInternalWrap] = React.useState(defaultWrap)
  const [query, setQuery] = React.useState("")
  const [current, setCurrent] = React.useState(1)
  const rowRefs = React.useRef(new Map<string, HTMLDivElement>())

  const selectedLevels = levels ?? internalLevels
  const isWrap = wrap ?? internalWrap

  const counts = React.useMemo(() => {
    const next: Partial<Record<LogViewerProLevel, number>> = {}
    for (const line of lines) next[line.level] = (next[line.level] ?? 0) + 1
    return next
  }, [lines])

  const needle = query.trim().toLowerCase()
  const visible = lines.filter((line) => {
    if (!selectedLevels.includes(line.level)) return false
    if (!needle) return true
    return (line.text + " " + line.time + " " + line.level).toLowerCase().includes(needle)
  })

  React.useEffect(() => {
    if (!needle || visible.length === 0) return
    const clamped = Math.min(Math.max(current, 1), visible.length)
    const target = visible[clamped - 1]
    const element = target ? rowRefs.current.get(target.id) : undefined
    try {
      element?.scrollIntoView?.({ block: "nearest" })
    } catch {
      /* jsdom / older engines: scrolling is best-effort */
    }
  }, [current, needle, visible])

  function handleLevels(next: LogViewerProLevel[]) {
    if (levels === undefined) setInternalLevels(next)
    onLevelsChange?.(next)
  }

  function handleWrap(next: boolean) {
    if (wrap === undefined) setInternalWrap(next)
    onWrapChange?.(next)
  }

  function handleQuery(next: string) {
    setQuery(next)
    setCurrent(1)
  }

  function stepMatch(direction: 1 | -1) {
    if (visible.length === 0) return
    setCurrent((value) => ((value - 1 + direction + visible.length) % visible.length) + 1)
  }

  return (
    <div data-slot="log-viewer-pro" className={cn(logViewerProVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border/35 px-3.5 py-2.5">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span key={`${visible.length}/${lines.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
            {visible.length}/{lines.length} LINES
          </span>
        </span>
        <span className="inline-flex min-h-11 shrink-0 items-center gap-2 sm:min-h-9">
          <label htmlFor={wrapId} className="text-xs font-normal text-muted-foreground">
            Wrap
          </label>
          <Switch id={wrapId} size="sm" checked={isWrap} onCheckedChange={handleWrap} aria-label="Wrap long lines" />
        </span>
      </div>
      <div className="flex flex-col gap-2.5 border-b border-border/35 px-3.5 py-2.5">
        <LogFilterBar selectedLevels={selectedLevels} onSelectedLevelsChange={handleLevels} counts={counts} />
        <LogSearch
          value={query}
          onValueChange={handleQuery}
          matchCount={needle ? visible.length : undefined}
          currentMatch={current}
          onNext={() => stepMatch(1)}
          onPrev={() => stepMatch(-1)}
          placeholder="Search logs…"
        />
      </div>
      <div
        data-slot="log-viewer-pro-body"
        data-wrap={isWrap || undefined}
        className="max-h-64 overflow-y-auto overscroll-contain px-1.5 py-2 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div role="log" aria-label={title} className="flex flex-col">
          {visible.map((line, index) => {
            const isCurrent = needle.length > 0 && index === Math.min(Math.max(current, 1), visible.length) - 1
            return (
            <div
              key={line.id}
              data-current-match={isCurrent || undefined}
              className={cn(
                "rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isCurrent && "bg-accent/60 shadow-[var(--shadow-surface)]",
              )}
              ref={(element) => {
                if (element) rowRefs.current.set(line.id, element)
                else rowRefs.current.delete(line.id)
              }}
            >
              <LogRow time={line.time} level={line.level} message={line.text} wrap={isWrap} highlight={needle || undefined} />
            </div>
            )
          })}
          {visible.length === 0 ? (
            <p className="s02-pop-in px-2 py-3 text-sm font-normal text-muted-foreground motion-reduce:animate-none">{emptyText}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { LogViewerPro }
