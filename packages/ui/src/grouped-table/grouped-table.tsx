"use client"

import { Fragment, useMemo, useState } from "react"
import { CaretDown } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { groupedTableVariants, type GroupedTableVariantProps } from "./grouped-table.variants"
import type { GroupedTableProps } from "./grouped-table.types"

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
                          className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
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
                  {!isCollapsed
                    ? group.rows.map((row) => (
                        <TableRow key={row.id}>
                          {columns.map((column) => (
                            <TableCell
                              key={column.key}
                              data-align={column.align === "right" ? "right" : undefined}
                              className={column.align === "center" ? "text-center" : undefined}
                            >
                              {row.values[column.key] ?? "\u2014"}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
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
