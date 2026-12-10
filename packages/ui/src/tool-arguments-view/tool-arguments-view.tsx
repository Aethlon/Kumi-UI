import { useState } from "react"
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { BracketsCurly, CaretDown } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

export const toolArgumentsViewVariants = cva(
  "flex w-full flex-col overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "text-xs", default: "", lg: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolArgumentsViewVariantProps = VariantProps<typeof toolArgumentsViewVariants>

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
  const entries = Object.entries(args)
  const [expanded, setExpanded] = useState(false)
  const visible = expanded || maxRows <= 0 || entries.length <= maxRows ? entries : entries.slice(0, maxRows)
  const hiddenCount = entries.length - visible.length

  return (
    <div data-slot="tool-arguments-view" data-expanded={expanded} className={cn(toolArgumentsViewVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3 px-3 pt-3 pb-2">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <BracketsCurly size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">{entries.length} {entries.length === 1 ? "ARG" : "ARGS"}</span>
      </div>
      {entries.length === 0 ? (
        <p className="px-3 pb-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div className="border-t border-border/35">
            {visible.map(([key, value]) => (
              <div key={key} className="flex items-baseline justify-between gap-3 border-b border-border/35 px-3 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] last:border-b-0 hover:bg-accent/60">
                <span title={key} className="min-w-0 shrink-0 truncate font-dotmatrix text-xs text-muted-foreground">{key}</span>
                <span title={formatValue(value)} className="min-w-0 font-dotmatrix text-xs break-all text-foreground tabular-nums">{formatValue(value)}</span>
              </div>
            ))}
          </div>
          {hiddenCount > 0 || expanded ? (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-left text-xs font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <CaretDown size={14} weight="light" aria-hidden className={cn("shrink-0 transition-transform duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none", expanded && "rotate-180")} />
              {expanded ? "Show fewer arguments" : `Show ${hiddenCount} more ${hiddenCount === 1 ? "argument" : "arguments"}`}
            </button>
          ) : null}
        </>
      )}
    </div>
  )
}
export { ToolArgumentsView }
