import { cn } from "@kumi/utils"

import { StreamingCursor } from "../streaming-cursor/streaming-cursor"
import { streamingTableVariants, type StreamingTableVariantProps } from "./streaming-table.variants"
import type { StreamingTableProps } from "./streaming-table.types"

const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const

/* Row entrance: an appended row mounts with a short rise-and-settle. Keys are
   positional, so existing rows keep their node and never replay; reduced motion
   collapses the tween to the final state. */
const ROW_ENTER =
  "animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function StreamingTable({
  columns,
  rows,
  caption,
  emptyLabel = "No rows yet",
  streaming = false,
  className,
  variant,
  size,
  ...props
}: StreamingTableProps & StreamingTableVariantProps) {
  return (
    <div
      data-slot="streaming-table"
      data-streaming={streaming || undefined}
      aria-live={streaming ? "polite" : undefined}
      className={cn(streamingTableVariants({ variant, size }), className)}
      {...props}
    >
      <table className="w-full border-collapse">
        {caption || streaming ? (
          <caption className="px-3 py-2 text-left font-dotmatrix text-xs text-muted-foreground">
            <span className="flex min-w-0 items-center justify-between gap-2">
              <span className="min-w-0 truncate">{caption}</span>
              {streaming ? (
                <span className="inline-flex shrink-0 items-center gap-1.5">
                  <span
                    aria-hidden
                    data-slot="streaming-table-dot"
                    className="size-1.5 rounded-full bg-brand s02-breathe motion-reduce:animate-none"
                  />
                  <span>Streaming</span>
                </span>
              ) : null}
            </span>
          </caption>
        ) : null}
        <thead>
          <tr className="border-b border-border/35">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase",
                  ALIGN_CLASS[column.align ?? "left"]
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr data-empty>
              <td colSpan={Math.max(1, columns.length)} className="px-3 py-4 text-sm text-muted-foreground">
                {emptyLabel}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => {
              const latest = streaming && rowIndex === rows.length - 1
              return (
                <tr
                  key={rowIndex}
                  data-row
                  data-latest={latest || undefined}
                  className={cn(
                    "border-b border-border/25 transition-colors duration-200 ease-[var(--ease-snappy)] last:border-b-0 motion-reduce:transition-none",
                    ROW_ENTER,
                    latest && "bg-muted/50"
                  )}
                >
                  {columns.map((column, columnIndex) => (
                    <td
                      key={column.key}
                      className={cn(
                        "font-normal tabular-nums text-foreground",
                        ALIGN_CLASS[column.align ?? "left"]
                      )}
                    >
                      {row[column.key]}
                      {latest && columnIndex === columns.length - 1 ? (
                        <StreamingCursor size="sm" className="ml-1" />
                      ) : null}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}

export { StreamingTable }
