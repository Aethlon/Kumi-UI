"use client"

import { Fragment, useState } from "react"
import { CaretRight } from "@phosphor-icons/react"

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
                  <TableRow data-state={expanded ? "expanded" : undefined}>
                    <TableCell className="text-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        {row.note ? (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`Details for ${row.name}`}
                            onClick={() => toggle(row.id)}
                            className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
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
                  {expanded && row.note ? (
                    <TableRow>
                      <TableCell colSpan={3} className="bg-muted/30 whitespace-normal text-muted-foreground">
                        {row.note}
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
