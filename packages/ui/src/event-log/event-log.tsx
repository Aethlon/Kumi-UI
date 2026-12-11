import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { SearchInput } from "../search-input/search-input"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

const eventLogVariants = cva(
  "flex w-full max-w-xl flex-col rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      density: {
        comfortable: "gap-3 p-4",
        compact: "gap-2.5 p-3",
      },
    },
    defaultVariants: { density: "comfortable" },
  },
)

export type EventLogLevel = "info" | "warning" | "error" | "debug"

export interface EventLogEntry {
  id: string
  time: string
  level: EventLogLevel
  message: string
  source?: string
}

export interface EventLogProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue">,
    VariantProps<typeof eventLogVariants> {
  entries: EventLogEntry[]
  title?: string
  className?: string
}

const LEVEL_CHIP: Record<EventLogLevel, string> = {
  info: "bg-rx-sky/10 text-rx-sky",
  warning: "bg-rx-amber/10 text-rx-amber",
  error: "bg-rx-rose/10 text-rx-rose",
  debug: "bg-muted text-muted-foreground",
}

const LEVEL_LABEL: Record<EventLogLevel, string> = {
  info: "INFO",
  warning: "WARN",
  error: "ERROR",
  debug: "DEBUG",
}

function matchesQuery(entry: EventLogEntry, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    entry.message.toLowerCase().includes(q) ||
    (entry.source ?? "").toLowerCase().includes(q) ||
    entry.level.includes(q)
  )
}

function EventLog({ entries, title = "Event log", density, className, ...props }: EventLogProps) {
  const [level, setLevel] = React.useState<string>("all")
  const [query, setQuery] = React.useState("")
  const visible = entries.filter(
    (entry) =>
      (level === "all" || entry.level === level) && matchesQuery(entry, query),
  )

  return (
    <div
      data-slot="event-log"
      className={cn(eventLogVariants({ density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {visible.length} OF {entries.length}
        </span>
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search events"
          aria-label="Search events"
          className="ml-auto max-w-44"
        />
      </div>

      <SegmentedControl
        size="sm"
        aria-label="Filter by level"
        value={level}
        onValueChange={setLevel}
        options={[
          { value: "all", label: "All" },
          { value: "info", label: "Info" },
          { value: "warning", label: "Warn" },
          { value: "error", label: "Error" },
          { value: "debug", label: "Debug" },
        ]}
      />

      <ul
        role="log"
        aria-label={title}
        className="s02-list-in max-h-72 overflow-x-auto overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-muted/40 px-3 py-1.5"
      >
        {visible.map((entry) => (
          <li
            key={entry.id}
            className="flex min-w-0 items-baseline gap-2.5 border-t border-border/35 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] first:border-t-0 motion-reduce:transition-none"
          >
            <span
              className={cn(
                "w-14 shrink-0 rounded-md px-1.5 py-0.5 text-center font-dotmatrix text-[0.65rem]",
                LEVEL_CHIP[entry.level],
              )}
            >
              {LEVEL_LABEL[entry.level]}
            </span>
            <time className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{entry.time}</time>
            {entry.source ? (
              <span className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground sm:block">
                {entry.source}
              </span>
            ) : null}
            <span className="min-w-0 flex-1 text-sm font-normal break-words text-foreground line-clamp-2">
              {entry.message}
            </span>
          </li>
        ))}
        {visible.length === 0 ? (
          <li className="py-4 text-center text-sm font-normal text-muted-foreground">
            No events match this filter.
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { EventLog, eventLogVariants }
