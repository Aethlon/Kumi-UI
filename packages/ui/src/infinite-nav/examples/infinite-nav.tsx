import * as React from "react"

import { InfiniteNav } from "@kumi/ui/infinite-nav"

const all = Array.from({ length: 16 }, (_, i) => "Event " + String(i + 1).padStart(2, "0"))
const batch = 4

export default function InfiniteNavExample() {
  const [count, setCount] = React.useState(batch)
  const [loading, setLoading] = React.useState(false)
  const hasMore = count < all.length

  function loadMore() {
    setLoading(true)
    window.setTimeout(() => {
      setCount((value) => Math.min(all.length, value + batch))
      setLoading(false)
    }, 450)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ul className="flex flex-col gap-1">
        {all.slice(0, count).map((item) => (
          <li
            key={item}
            className="rounded-lg border border-border/35 bg-card px-3.5 py-2 text-sm font-normal text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
      <InfiniteNav onLoadMore={loadMore} hasMore={hasMore} loading={loading} />
      <p className="text-center font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {count} / {all.length} LOADED
      </p>
    </div>
  )
}

export { InfiniteNavExample }
