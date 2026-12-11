import * as React from "react"

import { Loader2Icon } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Button } from "../button/button"

import { infiniteNavVariants, type InfiniteNavVariantProps } from "./infinite-nav.variants"
import type { InfiniteNavProps } from "./infinite-nav.types"

/*
 * InfiniteNav - sentinel-driven loading for append feeds. An
 * IntersectionObserver watches the sentinel and fires onLoadMore as it
 * nears the viewport; a fallback button always renders so the control
 * works without IntersectionObserver (jsdom, older engines) and stays
 * keyboard reachable. The observer is fully guarded: when
 * IntersectionObserver is undefined the component degrades to the
 * button alone and never throws.
 */

function InfiniteNav({
  onLoadMore,
  hasMore = true,
  loading = false,
  rootMargin = "200px",
  label = "Load more",
  loadingLabel = "Loading",
  endLabel = "End of results",
  showButton = true,
  variant = "default",
  size = "md",
  className,
  ...props
}: InfiniteNavProps & InfiniteNavVariantProps) {
  const sentinelRef = React.useRef<HTMLDivElement>(null)
  const stateRef = React.useRef({ onLoadMore, hasMore, loading })
  stateRef.current = { onLoadMore, hasMore, loading }

  const trigger = React.useCallback(() => {
    const state = stateRef.current
    if (!state.onLoadMore || !state.hasMore || state.loading) return
    void state.onLoadMore()
  }, [])

  React.useEffect(() => {
    const node = sentinelRef.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) trigger()
      },
      { rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, trigger])

  return (
    <div
      data-slot="infinite-nav"
      className={cn(infiniteNavVariants({ variant, size }), className)}
      {...props}
    >
      {hasMore || loading ? (
        <>
          {showButton ? (
            <Button
              type="button"
              variant={variant === "quiet" ? "ghost" : "outline"}
              size={size === "sm" ? "sm" : "default"}
              data-slot="infinite-nav-button"
              disabled={loading}
              aria-busy={loading || undefined}
              onClick={trigger}
            >
              {loading ? (
                <Loader2Icon aria-hidden className="motion-safe:animate-spin" />
              ) : null}
              {loading ? loadingLabel : label}
            </Button>
          ) : loading ? (
            <span role="status" className="s02-pop-in inline-flex items-center gap-1.5 text-sm font-normal text-muted-foreground motion-reduce:animate-none">
              <Loader2Icon aria-hidden className="motion-safe:animate-spin" />
              {loadingLabel}
            </span>
          ) : null}
          <span className="sr-only" role="status" aria-live="polite">
            {loading ? "Loading more results" : ""}
          </span>
        </>
      ) : (
        <p
          role="status"
          data-slot="infinite-nav-end"
          className="s02-pop-in font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none"
        >
          {endLabel}
        </p>
      )}
      <div ref={sentinelRef} data-slot="infinite-nav-sentinel" aria-hidden className="h-1 w-full" />
    </div>
  )
}

export { InfiniteNav }
