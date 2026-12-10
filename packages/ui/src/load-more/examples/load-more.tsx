import * as React from "react"

import { LoadMore } from "@kumi/ui/load-more"

const all = Array.from({ length: 12 }, (_, i) => "Artifact " + String(i + 1).padStart(2, "0"))
const batch = 4

export default function LoadMoreExample() {
  const [count, setCount] = React.useState(batch)
  const [loading, setLoading] = React.useState(false)
  const hasMore = count < all.length

  function append() {
    setLoading(true)
    window.setTimeout(() => {
      setCount((value) => Math.min(all.length, value + batch))
      setLoading(false)
    }, 450)
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <ul className="flex w-full flex-col gap-1">
        {all.slice(0, count).map((item) => (
          <li
            key={item}
            className="rounded-lg border border-border/35 bg-card px-3.5 py-2 text-sm font-normal text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
      <LoadMore onLoadMore={append} loading={loading} hasMore={hasMore} />
    </div>
  )
}

export { LoadMoreExample }
