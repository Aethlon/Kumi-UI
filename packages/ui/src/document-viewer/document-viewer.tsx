import * as React from "react"

import { Button } from "../button/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function DocumentViewer({
  title,
  pages,
  defaultPage = 0,
  className,
}: {
  title: string
  pages: string[]
  defaultPage?: number
  className?: string
}) {
  const [page, setPage] = React.useState(defaultPage)
  const safePage = Math.min(Math.max(0, page), Math.max(0, pages.length - 1))

  /* Stay uncontrolled for prev/next, but follow a new defaultPage (or a
     shrinking pages list) instead of freezing the mount-time page. */
  React.useEffect(() => {
    setPage(defaultPage)
  }, [defaultPage])

  React.useEffect(() => {
    setPage((current) => Math.min(Math.max(0, current), Math.max(0, pages.length - 1)))
  }, [pages.length])

  return (
    <div
      data-slot="document-viewer"
      data-page={safePage}
      data-pages={pages.length}
      className={cn("flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Previous page"
            disabled={safePage <= 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ChevronLeftIcon />
          </Button>
          <span
            aria-live="polite"
            className="min-w-14 text-center font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            {pages.length > 0 ? `${safePage + 1} / ${pages.length}` : "0 / 0"}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Next page"
            disabled={safePage >= pages.length - 1}
            onClick={() => setPage((p) => Math.min(pages.length - 1, p + 1))}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
      <div className="max-h-72 overflow-y-auto rounded-xl bg-background p-6 shadow-[var(--shadow-surface)] overscroll-contain">
        <p
          key={safePage}
          className="s02-list-in text-sm leading-relaxed font-normal whitespace-pre-wrap text-muted-foreground"
          style={{ animationDuration: "250ms" }}
        >
          {pages[safePage] ?? "No pages."}
        </p>
      </div>
    </div>
  )
}

export { DocumentViewer }
