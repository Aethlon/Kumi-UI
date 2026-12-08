import * as React from "react"

import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

type LogLevel = "info" | "warn" | "error" | "debug"

interface LogLine {
  time: string
  level: LogLevel
  text: string
}

const LEVEL_STYLES: Record<LogLevel, string> = {
  info: "text-muted-foreground",
  warn: "text-rx-amber",
  error: "text-rx-rose",
  debug: "text-muted-foreground/60",
}

const LEVEL_DOT: Record<LogLevel, string> = {
  info: "bg-muted-foreground/50",
  warn: "bg-rx-amber",
  error: "bg-rx-rose",
  debug: "bg-muted-foreground/30",
}

function LogViewer({
  lines,
  title = "Logs",
  className,
}: {
  lines: LogLine[]
  title?: string
  className?: string
}) {
  const [filter, setFilter] = React.useState<string>("all")
  const visible = lines.filter((line) => filter === "all" || line.level === filter)

  return (
    <div
      data-slot="log-viewer"
      className={cn("flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <SegmentedControl
          size="sm"
          value={filter}
          onValueChange={setFilter}
          options={[
            { value: "all", label: "All" },
            { value: "info", label: "Info" },
            { value: "warn", label: "Warn" },
            { value: "error", label: "Error" },
          ]}
        />
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
          {visible.length} LINES
        </span>
      </div>
      <div className="max-h-56 overflow-y-auto font-dotmatrix text-xs leading-relaxed">
        {visible.map((line, index) => (
          <div key={index} className="flex items-baseline gap-3 py-0.5">
            <span className="shrink-0 text-muted-foreground/70">{line.time}</span>
            <span className={cn("inline-flex w-16 shrink-0 items-center gap-1.5 uppercase", LEVEL_STYLES[line.level])}>
              <span aria-hidden className={cn("size-1.5 rounded-full", LEVEL_DOT[line.level])} />
              {line.level}
            </span>
            <span className="min-w-0 flex-1 truncate text-foreground/90">{line.text}</span>
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="py-4 text-center text-muted-foreground">No log lines at this level.</p>
        ) : null}
      </div>
    </div>
  )
}

export { LogViewer }
export type { LogLine, LogLevel }
