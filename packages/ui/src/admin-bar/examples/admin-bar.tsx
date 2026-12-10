import * as React from "react"

import { AdminBar, AdminBarItem } from "@kumi/ui/admin-bar"

export function AdminBarExample() {
  const [maintenance, setMaintenance] = React.useState(false)
  const [reviews, setReviews] = React.useState(3)

  return (
    <AdminBar
      start={
        <>
          <span className="inline-flex shrink-0 items-center gap-2 pl-1 font-dotmatrix text-xs font-normal whitespace-nowrap">
            <span
              aria-hidden
              className={
                maintenance
                  ? "size-1.5 rounded-full bg-rx-amber"
                  : "size-1.5 rounded-full bg-rx-emerald"
              }
            />
            ADMIN / {maintenance ? "MAINTENANCE" : "LIVE"}
          </span>
          <AdminBarItem href="#console" active>
            Console
          </AdminBarItem>
          <AdminBarItem href="#audit">Audit log</AdminBarItem>
        </>
      }
      end={
        <>
          <button
            type="button"
            aria-pressed={maintenance}
            onClick={() => setMaintenance((value) => !value)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {maintenance ? "Resume traffic" : "Maintenance mode"}
          </button>
          <AdminBarItem
            href="#review"
            onClick={(event) => {
              event.preventDefault()
              setReviews((value) => value + 1)
            }}
          >
            Review ({reviews})
          </AdminBarItem>
          <AdminBarItem href="#exit">Exit admin</AdminBarItem>
        </>
      }
    />
  )
}

export default AdminBarExample
