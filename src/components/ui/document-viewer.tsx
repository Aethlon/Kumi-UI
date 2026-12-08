import * as React from "react"

import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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

  return (
    <div
      data-slot="document-viewer"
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
          >
            <ChevronLeftIcon />
          </Button>
          <span className="min-w-14 text-center font-dotmatrix text-xs text-muted-foreground">
            {pages.length > 0 ? `${safePage + 1} / ${pages.length}` : "0 / 0"}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Next page"
            disabled={safePage >= pages.length - 1}
            onClick={() => setPage((p) => Math.min(pages.length - 1, p + 1))}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
      <div className="max-h-72 overflow-y-auto rounded-xl bg-background p-6 shadow-[var(--shadow-surface)]">
        <p className="text-sm leading-relaxed font-normal whitespace-pre-wrap text-muted-foreground">
          {pages[safePage] ?? "No pages."}
        </p>
      </div>
    </div>
  )
}

export { DocumentViewer }
