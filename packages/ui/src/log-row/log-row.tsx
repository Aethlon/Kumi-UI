import * as React from "react"

import { cn } from "@kumi/utils"

import { logRowLevelVariants, logRowVariants, type LogRowVariantProps } from "./log-row.variants"
import type { LogRowLevel, LogRowProps } from "./log-row.types"

const LEVEL_DOT: Record<LogRowLevel, string> = {
  debug: "bg-muted-foreground/40",
  info: "bg-rx-sky",
  success: "bg-rx-emerald",
  warn: "bg-rx-amber",
  error: "bg-rx-rose",
}

function highlightText(text: string, highlight: string): React.ReactNode {
  const lower = text.toLowerCase()
  const needle = highlight.toLowerCase()
  const parts: React.ReactNode[] = []
  let from = 0
  let index = lower.indexOf(needle, from)
  let key = 0
  while (index >= 0) {
    if (index > from) parts.push(text.slice(from, index))
    parts.push(
      <mark key={key} data-highlight className="rounded-sm bg-rx-amber/30 px-0 text-inherit transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        {text.slice(index, index + highlight.length)}
      </mark>,
    )
    key += 1
    from = index + highlight.length
    index = lower.indexOf(needle, from)
  }
  if (from < text.length) parts.push(text.slice(from))
  return parts.length > 0 ? parts : text
}

/*
 * LogRow — a single timestamped, levelled log line. This is the row the
 * shipped LogViewer draws inline; extracted here so image-stream,
 * build and pro viewers share one rendering (wrap + search highlight).
 */
function LogRow({
  time,
  level = "info",
  message,
  highlight,
  wrap = false,
  variant,
  className,
  children,
  ...props
}: LogRowProps & Omit<LogRowVariantProps, "level">) {
  const content = children ?? message ?? ""
  const rendered =
    highlight && typeof content === "string" && highlight.length > 0
      ? highlightText(content, highlight)
      : content
  return (
    <div
      data-slot="log-row"
      data-level={level}
      data-highlighted={highlight ? "true" : undefined}
      className={cn(logRowVariants({ variant, level }), className)}
      {...props}
    >
      {time ? (
        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground/80 tabular-nums">{time}</span>
      ) : null}
      <span className={logRowLevelVariants({ level })}>
        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", LEVEL_DOT[level])} />
        {level}
      </span>
      <span
        className={cn(
          "min-w-0 flex-1 font-dotmatrix text-xs leading-relaxed text-foreground/90",
          wrap ? "whitespace-pre-wrap [overflow-wrap:anywhere]" : "truncate",
        )}
      >
        {rendered}
      </span>
    </div>
  )
}

export { LogRow }
