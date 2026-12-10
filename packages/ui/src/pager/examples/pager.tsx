import * as React from "react"

import { Pager } from "@kumi/ui/pager"

const rows = Array.from({ length: 24 }, (_, i) => "Relay " + String(i + 1).padStart(2, "0"))
const perPage = 4

export default function PagerExample() {
  const [page, setPage] = React.useState(1)
  const total = Math.ceil(rows.length / perPage)
  const visible = rows.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ul className="flex flex-col divide-y divide-border/35 rounded-lg border border-border/35 bg-card">
        {visible.map((row) => (
          <li
            key={row}
            className="flex items-center justify-between px-3.5 py-2.5 text-sm font-normal text-foreground"
          >
            {row}
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              PAGE {String(page).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
      <Pager page={page} totalPages={total} onPageChange={setPage} showInfo />
    </div>
  )
}

export { PagerExample }
