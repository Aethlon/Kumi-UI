"use client"

import { Fragment, useState } from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { specTableVariants, type SpecTableVariantProps } from "./spec-table.variants"
import type { SpecTableProps } from "./spec-table.types"

/**
 * SpecTable — key/spec/value rows for product or device specifications.
 * Rows with a `note` expand in place (button + aria-expanded) so supporting
 * detail stays one interaction away without a second page. Horizontal scroll
 * is owned by the Table container, so wide values never widen the page.
 */
function SpecTable({
  className,
  variant,
  rows = [],
  caption,
  labels,
  emptyMessage,
  defaultExpandedId = null,
  onExpandedChange,
  ...props
}: SpecTableProps & SpecTableVariantProps) {
  const [expandedId, setExpandedId] = useState<string | null>(defaultExpandedId)

  const toggle = (id: string) => {
    setExpandedId((current) => {
      const next = current === id ? null : id
      onExpandedChange?.(next)
      return next
    })
  }

  return (
    <div data-slot="spec-table" className={cn(specTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.specification ?? "Specification"}</TableHead>
            <TableHead>{labels?.value ?? "Value"}</TableHead>
            <TableHead data-align="right">{labels?.unit ?? "Unit"}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3}>{emptyMessage ?? "No specifications."}</TableCell>
            </TableRow>
          ) : (
            rows.map((row) => {
              const expanded = expandedId === row.id
              return (
                <Fragment key={row.id}>
                  <TableRow
                    data-state={expanded ? "expanded" : undefined}
                    className={expanded ? "bg-muted/20" : undefined}
                  >
                    <TableCell className="text-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        {row.note ? (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`Details for ${row.name}`}
                            onClick={() => toggle(row.id)}
                            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-7"
                          >
                            <CaretRight
                              size={14}
                              weight="light"
                              aria-hidden
                              className={cn(
                                "transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                                expanded && "rotate-90",
                              )}
                            />
                          </button>
                        ) : null}
                        {row.name}
                      </span>
                    </TableCell>
                    <TableCell className="whitespace-normal text-foreground">{row.value}</TableCell>
                    <TableCell data-align="right" className="font-dotmatrix">
                      {row.unit ?? "\u2014"}
                    </TableCell>
                  </TableRow>
                  {row.note ? (
                    <TableRow
                      data-state={expanded ? "expanded" : "collapsed"}
                      style={expanded ? undefined : { borderBottomWidth: 0 }}
                    >
                      <TableCell
                        colSpan={3}
                        className="bg-muted/30 py-0 whitespace-normal text-muted-foreground"
                      >
                        <div
                          data-slot="spec-table-note-region"
                          data-open={expanded || undefined}
                          data-closed={!expanded || undefined}
                          aria-hidden={!expanded || undefined}
                          inert={!expanded || undefined}
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                            expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="min-h-0 min-w-0 overflow-hidden">
                            <p className="py-2.5">{row.note}</p>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : null}
                </Fragment>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { SpecTable }
