import { useState } from "react"

import { PageFooter } from "@kumi/ui/page-footer"
import { Button } from "@kumi/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"

export default function PageFooterExample() {
  const [page, setPage] = useState(1)
  const [surface, setSurface] = useState<"default" | "muted">("default")
  const total = 4

  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button size="sm" variant={surface === "default" ? "default" : "outline"} aria-pressed={surface === "default"} onClick={() => setSurface("default")}>
          Default
        </Button>
        <Button size="sm" variant={surface === "muted" ? "default" : "outline"} aria-pressed={surface === "muted"} onClick={() => setSurface("muted")}>
          Muted
        </Button>
      </div>
      <PageFooter
        surface={surface}
        summary={`${(page - 1) * 12 + 1}-${Math.min(page * 12, 48)} of 48 runs`}
        meta={`PAGE ${page} / ${total} - UPDATED 08:42`}
        actions={
          <>
            <Button variant="outline" size="sm">Export page</Button>
            <Button size="sm">Save view</Button>
          </>
        }
      >
        <span className="text-sm font-normal text-muted-foreground">Sorted by started, newest first</span>
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <Button size="icon-sm" variant="outline" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
            <ChevronLeftIcon aria-hidden />
          </Button>
          {Array.from({ length: total }, (_, index) => index + 1).map((value) => (
            <Button key={value} size="icon-sm" variant={value === page ? "default" : "ghost"} aria-current={value === page ? "page" : undefined} onClick={() => setPage(value)}>
              {value}
            </Button>
          ))}
          <Button size="icon-sm" variant="outline" aria-label="Next page" disabled={page === total} onClick={() => setPage((value) => Math.min(total, value + 1))}>
            <ChevronRightIcon aria-hidden />
          </Button>
        </nav>
      </PageFooter>
    </div>
  )
}
