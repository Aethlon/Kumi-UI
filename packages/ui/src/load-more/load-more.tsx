import { Loader2Icon } from "@kumi/icons"
import { Button } from "../button/button"

import type { LoadMoreVariantProps } from "./load-more.variants"
import type { LoadMoreProps } from "./load-more.types"

/*
 * LoadMore - explicit append button with a loading state, composed from
 * Button (variant/size are the Button maps via loadMoreVariants). When
 * hasMore is false it renders a dotmatrix end-of-results status instead
 * of the button (or nothing when endLabel is null).
 */

function LoadMore({
  onLoadMore,
  onClick,
  loading = false,
  hasMore = true,
  label = "Load more",
  loadingLabel = "Loading",
  endLabel = "No more results",
  variant = "outline",
  size = "default",
  disabled,
  className,
  ...props
}: LoadMoreProps & LoadMoreVariantProps) {
  if (!hasMore) {
    if (endLabel === null || endLabel === undefined) return null
    return (
      <span
        role="status"
        data-slot="load-more-end"
        className="s02-pop-in inline-flex font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none"
      >
        {endLabel}
      </span>
    )
  }

  return (
    <Button
      type="button"
      data-slot="load-more"
      variant={variant}
      size={size}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) return
        if (onLoadMore) {
          onLoadMore(event)
        } else {
          onClick?.(event)
        }
      }}
      {...props}
    >
      {loading ? <Loader2Icon aria-hidden className="motion-safe:animate-spin" /> : null}
      <span
        key={loading ? "loading" : "label"}
        className="s02-pop-in inline-flex items-center motion-reduce:animate-none"
      >
        {loading ? loadingLabel : label}
      </span>
    </Button>
  )
}

export { LoadMore }
