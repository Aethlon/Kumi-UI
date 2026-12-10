import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Button } from "../button/button"

import { prevNextVariants, type PrevNextVariantProps } from "./prev-next.variants"
import type { PrevNextLink, PrevNextProps } from "./prev-next.types"

/*
 * PrevNext - paired previous/next actions for articles and paged views.
 * Previous is a secondary Button on the left, Next is the primary Button
 * on the right. Either side renders an anchor (Button render pattern)
 * when it carries an href. A missing side leaves a spacer so the pair
 * keeps its alignment.
 */

function renderSide(
  side: PrevNextLink,
  direction: "prev" | "next",
  buttonVariant: "secondary" | "default",
  buttonSize: "sm" | "default",
  onSide?: React.MouseEventHandler<HTMLElement>,
) {
  const label = side.label ?? (direction === "prev" ? "Previous" : "Next")
  const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
    side.onClick?.(event)
    onSide?.(event)
  }

  const content = (
    <>
      {direction === "prev" ? <ChevronLeftIcon data-icon="inline-start" aria-hidden /> : null}
      <span className="max-w-40 truncate sm:max-w-none">{label}</span>
      {direction === "next" ? <ChevronRightIcon data-icon="inline-end" aria-hidden /> : null}
    </>
  )

  if (side.href) {
    return (
      <Button
        variant={buttonVariant}
        size={buttonSize}
        nativeButton={false}
        disabled={side.disabled}
        aria-label={direction === "prev" ? "Go to previous" : "Go to next"}
        data-slot="prev-next-link"
        data-direction={direction}
        onClick={handleClick}
        render={
          <a
            href={side.href}
            aria-disabled={side.disabled || undefined}
            onClick={(event) => {
              if (side.disabled) event.preventDefault()
            }}
          />
        }
      >
        {content}
      </Button>
    )
  }

  return (
    <Button
      type="button"
      variant={buttonVariant}
      size={buttonSize}
      disabled={side.disabled}
      aria-label={direction === "prev" ? "Go to previous" : "Go to next"}
      data-slot="prev-next-link"
      data-direction={direction}
      onClick={handleClick}
    >
      {content}
    </Button>
  )
}

function PrevNext({
  prev,
  next,
  onPrev,
  onNext,
  variant = "default",
  size = "md",
  className,
  "aria-label": ariaLabel = "Related pages",
  ...props
}: PrevNextProps & PrevNextVariantProps) {
  const buttonSize = size === "sm" ? "sm" : "default"

  return (
    <nav
      data-slot="prev-next"
      aria-label={ariaLabel}
      className={cn(prevNextVariants({ variant, size }), className)}
      {...props}
    >
      {prev ? (
        renderSide(prev, "prev", "secondary", buttonSize, onPrev)
      ) : (
        <span aria-hidden className="flex-1" />
      )}
      {next ? (
        renderSide(next, "next", "default", buttonSize, onNext)
      ) : (
        <span aria-hidden className="flex-1" />
      )}
    </nav>
  )
}

export { PrevNext }
