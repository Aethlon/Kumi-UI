import { useId, useState } from "react"
import type * as React from "react"
import { BracketsCurlyIcon as BracketsCurly, ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  toolArgumentsViewVariants,
  type ToolArgumentsViewVariantProps,
} from "./tool-arguments-view.variants"

export interface ToolArgumentsViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Arguments object; entries render as key/value rows in insertion order. */
  args: Record<string, unknown>
  /** Section heading. Defaults to "Arguments". */
  title?: string
  /** Rows shown before the expand toggle. Defaults to 4. */
  maxRows?: number
  /** Message when `args` has no entries. */
  emptyLabel?: string
}

function formatValue(value: unknown): string {
  if (value === null) return "null"
  if (typeof value === "string") return value
  if (typeof value === "number" || typeof value === "boolean") return String(value)
  try {
    const text = JSON.stringify(value)
    return text.length > 80 ? `${text.slice(0, 77)}…` : text
  } catch {
    return String(value)
  }
}

function ArgRow({ name, value }: { name: string; value: unknown }) {
  const text = formatValue(value)
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/35 px-3 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] last:border-b-0 hover:bg-accent/60 motion-reduce:transition-none">
      <span title={name} className="min-w-0 shrink-0 truncate font-dotmatrix text-xs text-muted-foreground">
        {name}
      </span>
      <span title={text} className="min-w-0 font-dotmatrix text-xs break-all text-foreground tabular-nums">
        {text}
      </span>
    </div>
  )
}

function ToolArgumentsView({
  args,
  title = "Arguments",
  maxRows = 4,
  emptyLabel = "No arguments recorded.",
  variant,
  size,
  className,
  ...props
}: ToolArgumentsViewProps & ToolArgumentsViewVariantProps) {
  const regionId = useId()
  const entries = Object.entries(args)
  const [expanded, setExpanded] = useState(false)
  const canExpand = maxRows > 0 && entries.length > maxRows
  const shown = canExpand ? entries.slice(0, maxRows) : entries
  const rest = canExpand ? entries.slice(maxRows) : []
  const hiddenCount = entries.length - shown.length

  return (
    <div
      data-slot="tool-arguments-view"
      data-expanded={expanded}
      className={cn(toolArgumentsViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 px-3 pt-3 pb-2">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <BracketsCurly size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span
          className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          <span key={entries.length} className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none inline-block">
            {entries.length} {entries.length === 1 ? "ARG" : "ARGS"}
          </span>
        </span>
      </div>
      {entries.length === 0 ? (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none px-3 pb-3 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <>
          <div className="max-h-64 overflow-y-auto overscroll-contain border-t border-border/35">
            <div className="s02-list-in">
              {shown.map(([key, value]) => (
                <ArgRow key={key} name={key} value={value} />
              ))}
            </div>
            {rest.length > 0 ? (
              <div
                id={regionId}
                data-reveal={expanded ? "open" : "closed"}
                aria-hidden={!expanded}
                inert={!expanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  {rest.map(([key, value]) => (
                    <ArgRow key={key} name={key} value={value} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {hiddenCount > 0 || expanded ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={regionId}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-left text-xs font-normal text-muted-foreground transition-[color,opacity] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 motion-reduce:transition-none sm:min-h-8"
            >
              <CaretDown
                size={14}
                weight="light"
                aria-hidden
                className={cn(
                  "shrink-0 transition-transform duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  expanded && "rotate-180",
                )}
              />
              {expanded ? "Show fewer arguments" : `Show ${hiddenCount} more ${hiddenCount === 1 ? "argument" : "arguments"}`}
            </button>
          ) : null}
        </>
      )}
    </div>
  )
}
export { ToolArgumentsView }
