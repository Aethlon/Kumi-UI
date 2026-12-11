"use client"

import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { groupedTableVariants, type GroupedTableVariantProps } from "./grouped-table.variants"
import type { GroupedTableProps } from "./grouped-table.types"

const GROUP_EXIT_MS = 200

/*
 * Presence for group rows: a collapsing group stays mounted for one exit
 * tween (grid-rows 1fr -> 0fr per cell, opacity) before unmount, and an
 * expanding group starts at 0fr and is revealed a frame later so the same
 * tween plays on enter. Under reduced motion collapses unmount immediately.
 */
function usePresenceIds(activeIds: readonly string[]) {
  const [presentIds, setPresentIds] = useState<string[]>(() => [...activeIds])
  const [revealedIds, setRevealedIds] = useState<string[]>(() => [...activeIds])
  const exitTimers = useRef(new Map<string, number>())
  const activeKey = activeIds.join("\u0000")

  useEffect(
    () => () => {
      for (const timer of exitTimers.current.values()) window.clearTimeout(timer)
      exitTimers.current.clear()
    },
    [],
  )

  useEffect(() => {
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
        }, GROUP_EXIT_MS)
        exitTimers.current.set(id, timer)
      }
    }
  }, [activeKey, presentIds])

  useEffect(() => {
    const next = presentIds.filter((id) => activeIds.includes(id))
    setRevealedIds((current) =>
      current.length === next.length && current.every((id, index) => id === next[index])
        ? current
        : next,
    )
  }, [presentIds, activeIds])

  return { presentIds, revealedIds }
}

/**
 * GroupedTable — sections separated by group header rows. Each header is a
 * toggle (`aria-expanded`) with a row-count badge and optional trailing
 * meta; collapsing hides that group's rows. Works uncontrolled
 * (`defaultCollapsedIds`) or controlled (`collapsedIds` + callback).
 */
function GroupedTable({
  className,
  variant,
  columns = [],
  groups = [],
  defaultCollapsedIds = [],
  collapsedIds,
  onCollapsedChange,
  caption,
  labels,
  emptyMessage,
  ...props
}: GroupedTableProps & GroupedTableVariantProps) {
  const [internalCollapsed, setInternalCollapsed] = useState<string[]>(defaultCollapsedIds)
  const collapsed = collapsedIds ?? internalCollapsed
  const collapsedSet = useMemo(() => new Set(collapsed), [collapsed])
  const expandedGroupIds = useMemo(
    () => groups.filter((group) => !collapsedSet.has(group.id)).map((group) => group.id),
    [groups, collapsedSet],
  )
  const { presentIds, revealedIds } = usePresenceIds(expandedGroupIds)

  const toggle = (id: string) => {
    const next = collapsedSet.has(id) ? collapsed.filter((current) => current !== id) : [...collapsed, id]
    setInternalCollapsed(next)
    onCollapsedChange?.(next)
  }

  const colSpan = Math.max(columns.length, 1)

  return (
    <div data-slot="grouped-table" className={cn(groupedTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colSpan}>{emptyMessage ?? "No groups."}</TableCell>
            </TableRow>
          ) : (
            groups.map((group) => {
              const isCollapsed = collapsedSet.has(group.id)
              const groupName =
                typeof group.label === "string" ? group.label : group.id
              return (
                <Fragment key={group.id}>
                  <TableRow className="bg-muted/40 hover:bg-muted/40" data-state={isCollapsed ? "collapsed" : undefined}>
                    <TableCell colSpan={colSpan} className="whitespace-normal">
                      <span className="flex w-full flex-wrap items-center gap-2">
                        <button
                          type="button"
                          aria-expanded={!isCollapsed}
                          aria-label={`${isCollapsed ? (labels?.expand ?? "Expand") : (labels?.collapse ?? "Collapse")} ${groupName}`}
                          onClick={() => toggle(group.id)}
                          className="inline-flex size-11 -m-2.5 shrink-0 touch-manipulation items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
                        >
                          <CaretDown
                            size={14}
                            weight="light"
                            aria-hidden
                            className={cn(
                              "transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                              isCollapsed && "-rotate-90",
                            )}
                          />
                        </button>
                        <span className="text-foreground">{group.label}</span>
                        <Badge variant="secondary" className="font-dotmatrix">
                          {group.rows.length}
                        </Badge>
                        {group.meta ? <span className="ml-auto font-dotmatrix text-muted-foreground">{group.meta}</span> : null}
                      </span>
                    </TableCell>
                  </TableRow>
                  {presentIds.includes(group.id)
                    ? group.rows.map((row) => {
                        const visualOpen = !isCollapsed && revealedIds.includes(group.id)
                        return (
                          <TableRow
                            key={row.id}
                            data-open={visualOpen || undefined}
                            aria-hidden={!visualOpen || undefined}
                          >
                            {columns.map((column) => (
                              <TableCell
                                key={column.key}
                                data-align={column.align === "right" ? "right" : undefined}
                                className={cn(
                                  "p-0 whitespace-normal",
                                  column.align === "center" && "text-center",
                                )}
                              >
                                <div
                                  data-slot="grouped-table-row-detail"
                                  aria-hidden={!visualOpen || undefined}
                                  inert={!visualOpen || undefined}
                                  className={cn(
                                    "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                                    visualOpen
                                      ? "grid-rows-[1fr] opacity-100"
                                      : "grid-rows-[0fr] opacity-0",
                                  )}
                                >
                                  <div className="min-h-0 overflow-hidden">
                                    <div className="px-3 py-2.5">
                                      {row.values[column.key] ?? "\u2014"}
                                    </div>
                                  </div>
                                </div>
                              </TableCell>
                            ))}
                          </TableRow>
                        )
                      })
                    : null}
                </Fragment>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { GroupedTable }
