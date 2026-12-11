import * as React from "react"

import { cn } from "@kumi/utils"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../pagination/pagination"

import { pagerVariants, type PagerVariantProps } from "./pager.variants"
import type { PagerProps } from "./pager.types"

/*
 * Pager - numbered pagination composed from the Pagination primitive.
 * Page numbers render in dotmatrix type via PaginationLink; the window
 * always shows first/last plus `siblingCount` pages around the current
 * page and collapses gaps into ellipses, so the control stays compact
 * at 390px (Previous/Next labels hide below sm).
 */

type PageSlot = number | "start-ellipsis" | "end-ellipsis"

function pageWindow(page: number, total: number, siblingCount: number): PageSlot[] {
  const siblings = Math.max(0, siblingCount)
  const shown = new Set<number>([1, total])
  for (let p = page - siblings; p <= page + siblings; p += 1) {
    if (p >= 1 && p <= total) shown.add(p)
  }
  const sorted = [...shown].sort((a, b) => a - b)
  const slots: PageSlot[] = []
  sorted.forEach((p, i) => {
    if (i > 0) {
      const gap = p - sorted[i - 1]
      if (gap === 2) {
        slots.push(sorted[i - 1] + 1)
      } else if (gap > 2) {
        slots.push(p === total ? "end-ellipsis" : "start-ellipsis")
      }
    }
    slots.push(p)
  })
  return slots
}

function Pager({
  page,
  defaultPage = 1,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showInfo = false,
  variant = "default",
  size = "md",
  className,
  "aria-label": ariaLabel = "Pages",
  ...props
}: PagerProps & PagerVariantProps) {
  const total = Math.max(1, Math.floor(totalPages) || 1)
  const [internal, setInternal] = React.useState(defaultPage)
  const current = Math.min(Math.max(page ?? internal, 1), total)

  function go(nextPage: number) {
    const clamped = Math.min(Math.max(nextPage, 1), total)
    if (clamped === current) return
    if (page === undefined) setInternal(clamped)
    onPageChange?.(clamped)
  }

  const linkSize = size === "sm" ? "icon-sm" : "icon"

  return (
    <div
      data-slot="pager"
      className={cn(pagerVariants({ variant, size }), className)}
      {...props}
    >
      <Pagination aria-label={ariaLabel}>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              size={linkSize === "icon-sm" ? "sm" : "default"}
              disabled={current <= 1}
              onClick={() => go(current - 1)}
            />
          </PaginationItem>
          {pageWindow(current, total, siblingCount).map((slot) =>
            typeof slot === "number" ? (
              <PaginationItem key={slot}>
                <PaginationLink
                  size={linkSize}
                  isActive={slot === current}
                  onClick={() => go(slot)}
                  aria-label={"Go to page " + slot}
                >
                  {slot}
                </PaginationLink>
              </PaginationItem>
            ) : (
              <PaginationItem key={slot}>
                <PaginationEllipsis />
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext
              size={linkSize === "icon-sm" ? "sm" : "default"}
              disabled={current >= total}
              onClick={() => go(current + 1)}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      {showInfo ? (
        <span
          aria-live="polite"
          data-slot="pager-readout"
          className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums sm:inline"
        >
          <span
            key={current}
            data-slot="pager-readout-value"
            className="s02-reveal inline-block"
            style={{ animationDuration: "250ms" }}
          >
            {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </span>
      ) : null}
    </div>
  )
}

export { Pager }
