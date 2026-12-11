import * as React from "react"

import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { expandableRowsVariants, type ExpandableRowsVariantProps } from "./expandable-rows.variants"
import type { ExpandableRowsColumn, ExpandableRowsProps, ExpandableRowsRow } from "./expandable-rows.types"

function statusDotClass(content: React.ReactNode) {
  const text =
    typeof content === "string" || typeof content === "number" ? String(content).toLowerCase() : ""
  if (/(live|online|complete|done|success|healthy|pass)/.test(text)) return "bg-rx-emerald"
  if (/(paus|pend|standby|warn|at-risk|risk|slow)/.test(text)) return "bg-rx-amber"
  if (/(fail|error|offline|down|critical|fault)/.test(text)) return "bg-rx-rose"
  return "bg-rx-sky"
}

const DETAIL_EXIT_MS = 200

/*
 * Presence for detail sub-rows: a departing row stays mounted for one exit
 * tween (grid-rows 1fr -> 0fr, opacity) before unmount, and a newly present
 * row starts at 0fr and is revealed a frame later so the same tween plays
 * on enter. Under reduced motion departures unmount immediately.
 */
function usePresenceIds(activeIds: readonly string[]) {
  const [presentIds, setPresentIds] = React.useState<string[]>(() => [...activeIds])
  const [revealedIds, setRevealedIds] = React.useState<string[]>(() => [...activeIds])
  const exitTimers = React.useRef(new Map<string, number>())
  const activeKey = activeIds.join("\u0000")

  React.useEffect(
    () => () => {
      for (const timer of exitTimers.current.values()) window.clearTimeout(timer)
      exitTimers.current.clear()
    },
    [],
  )

  React.useEffect(() => {
    const active = activeKey ? activeKey.split("\u0000") : []
    const missing = active.filter((id) => !presentIds.includes(id))
    if (missing.length > 0) setPresentIds([...presentIds, ...missing])

    const reduceMotion =
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const departed = presentIds.filter(
      (id) => !active.includes(id) && !exitTimers.current.has(id),
    )
    for (const id of active) {
      const timer = exitTimers.current.get(id)
      if (timer !== undefined) {
        window.clearTimeout(timer)
        exitTimers.current.delete(id)
      }
    }
    if (reduceMotion && departed.length > 0) {
      setPresentIds((current) => current.filter((id) => active.includes(id)))
    } else {
      for (const id of departed) {
        const timer = window.setTimeout(() => {
          exitTimers.current.delete(id)
          setPresentIds((current) => current.filter((currentId) => currentId !== id))
        }, DETAIL_EXIT_MS)
        exitTimers.current.set(id, timer)
      }
    }
  }, [activeKey, presentIds])

  React.useEffect(() => {
    const next = presentIds.filter((id) => activeIds.includes(id))
    setRevealedIds((current) =>
      current.length === next.length && current.every((id, index) => id === next[index])
        ? current
        : next,
    )
  }, [presentIds, activeIds])

  return { presentIds, revealedIds }
}

function CellValue({ column, row }: { column: ExpandableRowsColumn; row: ExpandableRowsRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    return (
      <Badge variant="outline" className="font-dotmatrix">
        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", statusDotClass(content))} />
        {content}
      </Badge>
    )
  }
  return (
    <span
      className={cn(
        (column.kind === "mono" || column.kind === "number") && "font-dotmatrix text-foreground",
        column.kind === "number" && "tabular-nums",
      )}
    >
      {content}
    </span>
  )
}

/* ExpandableRows: a chevron per row reveals a spanning sub-row below it. */
function ExpandableRows({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Expandable rows",
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  renderExpanded,
  expandLabel,
  emptyMessage = "No rows to show.",
  ...props
}: ExpandableRowsProps & ExpandableRowsVariantProps) {
  const [internalIds, setInternalIds] = React.useState<readonly string[]>(defaultExpandedIds)
  const activeIds = expandedIds ?? internalIds
  const { presentIds, revealedIds } = usePresenceIds(activeIds)
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const prefix = `expandable-rows-${baseId}`

  function toggle(row: ExpandableRowsRow) {
    const expanded = !activeIds.includes(row.id)
    const next = expanded ? [...activeIds, row.id] : activeIds.filter((id) => id !== row.id)
    if (expandedIds === undefined) setInternalIds(next)
    onExpandedChange?.(next, row, expanded)
  }

  return (
    <div data-slot="expandable-rows" className={cn(expandableRowsVariants({ variant, size }), className)} {...props}>
      <Table aria-label={caption ? undefined : label}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pr-0">
              <span className="sr-only">Expand</span>
            </TableHead>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align} className={column.className}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + 1} className="py-6 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.flatMap((row) => {
              const expanded = activeIds.includes(row.id)
              const panelId = `${prefix}-${row.id}`
              const name = String(row.name ?? row.id)
              const main = (
                <TableRow key={row.id} data-state={expanded ? "selected" : undefined}>
                  <TableCell className="w-10 pr-0">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      aria-label={expandLabel?.(row, expanded) ?? `${expanded ? "Collapse" : "Expand"} ${name}`}
                      onClick={() => toggle(row)}
                      className="inline-flex size-11 -m-2 touch-manipulation items-center justify-center rounded-lg text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                    >
                      <ChevronRightIcon
                        aria-hidden
                        className={cn(
                          "size-4 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          expanded && "rotate-90",
                        )}
                      />
                    </button>
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      data-align={column.align}
                      className={cn(expanded ? "text-foreground" : undefined, column.className)}
                    >
                      <CellValue column={column} row={row} />
                    </TableCell>
                  ))}
                </TableRow>
              )
              if (!presentIds.includes(row.id)) return [main]
              const visualOpen = expanded && revealedIds.includes(row.id)
              const sub = (
                <TableRow key={`${row.id}-expanded`} className="hover:bg-transparent">
                  <TableCell colSpan={columns.length + 1} className="bg-muted/25 p-0 whitespace-normal">
                    <div
                      id={panelId}
                      data-slot="expandable-rows-detail"
                      data-open={visualOpen || undefined}
                      role={visualOpen ? "region" : undefined}
                      aria-label={`Details for ${name}`}
                      aria-hidden={!visualOpen || undefined}
                      inert={!visualOpen || undefined}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        visualOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="px-5 py-3 text-sm font-normal text-muted-foreground">
                          {renderExpanded ? (
                            renderExpanded(row)
                          ) : (
                            <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                              {columns.map((column) => (
                                <div key={column.key} className="flex items-baseline justify-between gap-4">
                                  <dt className="font-dotmatrix text-[0.7rem] tracking-wide uppercase">{column.label}</dt>
                                  <dd className="font-normal text-foreground">
                                    <CellValue column={column} row={row} />
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          )}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )
              return [main, sub]
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { ExpandableRows }
