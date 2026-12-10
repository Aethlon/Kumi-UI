import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CaretRight } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

export const toolTraceRowVariants = cva(
  "flex w-full min-w-0 items-center gap-3 rounded-lg border border-border/35 bg-card px-3 py-2.5 font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "shadow-[var(--shadow-card)]",
        plain: "border-transparent bg-transparent px-0 shadow-none",
      },
      size: { sm: "gap-2 px-2 py-1.5 text-xs", default: "", lg: "gap-4 px-4 py-3" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolTraceRowVariantProps = VariantProps<typeof toolTraceRowVariants>

export type ToolTraceStatus = "running" | "complete" | "error" | "pending"

export interface ToolTraceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onClick"> {
  /** Click handler; receives the row element event in either rendered form. */
  onClick?: React.MouseEventHandler<HTMLElement>
  /** Tool name in the trace, e.g. "vector_search". */
  name: string
  /** Step status; drives the dot colour and the status word. */
  status?: ToolTraceStatus
  /** Elapsed milliseconds; formatted as `812ms` / `1.2s`. */
  durationMs?: number
  /** Pre-formatted duration label; wins over `durationMs` when both are set. */
  durationLabel?: string
  /** Wall-clock start label, e.g. "08:42:11". */
  startedAt?: string
  /** Tokens consumed by this step. */
  tokens?: number
  /** Marks the row as the currently inspected trace step. */
  selected?: boolean
  /** When set, the row becomes a real button and fires on activation. */
  onSelect?: (name: string) => void
}

const STATUS_DOT: Record<ToolTraceStatus, string> = {
  running: "bg-brand animate-pulse motion-reduce:animate-none",
  complete: "bg-rx-emerald",
  error: "bg-rx-rose",
  pending: "bg-muted-foreground/50",
}

function formatDuration(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}ms`
  return `${(ms / 1000).toFixed(ms % 1000 === 0 ? 0 : 1)}s`
}

function ToolTraceRow({
  name,
  status = "complete",
  durationMs,
  durationLabel,
  startedAt,
  tokens,
  selected = false,
  onSelect,
  variant,
  size,
  className,
  onClick,
  ...props
}: ToolTraceRowProps & ToolTraceRowVariantProps) {
  const duration = durationLabel ?? (durationMs !== undefined ? formatDuration(durationMs) : undefined)
  const classes = cn(
    toolTraceRowVariants({ variant, size }),
    onSelect ? "cursor-pointer text-left hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none" : "",
    selected ? "ring-1 ring-brand/50" : "",
    className,
  )
  const content = (
    <>
      <span aria-hidden className={cn("size-2 shrink-0 rounded-full", STATUS_DOT[status])} />
      <span title={name} className="min-w-0 flex-1 truncate font-dotmatrix text-sm text-foreground">{name}</span>
      {startedAt ? (
        <span className="hidden shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums sm:inline">{startedAt}</span>
      ) : null}
      {tokens !== undefined ? (
        <span className="hidden shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums min-[480px]:inline">{tokens} TOK</span>
      ) : null}
      {duration ? (
        <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">{duration}</span>
      ) : null}
      <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase">{status}</span>
      {onSelect ? <CaretRight size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" /> : null}
    </>
  )

  if (onSelect) {
    return (
      <button
        type="button"
        data-slot="tool-trace-row"
        data-status={status}
        data-selected={selected}
        aria-pressed={selected}
        aria-label={`${name}, ${status}${duration ? `, ${duration}` : ""}`}
        className={classes}
        onClick={(event) => { onSelect(name); onClick?.(event) }}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    )
  }
  return (
    <div data-slot="tool-trace-row" data-status={status} data-selected={selected} className={classes} onClick={onClick} {...props}>
      {content}
    </div>
  )
}
export { ToolTraceRow }
