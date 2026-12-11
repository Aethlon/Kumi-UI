import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { nextLinkVariants, type NextLinkVariantProps } from "./next-link.variants"
import type { NextLinkProps } from "./next-link.types"

/*
 * NextLink - card-style "next page" link with an optional dotmatrix meta
 * line and description. Renders an anchor with `href`, a button without.
 * The trailing chevron nudges on hover via an eased tween.
 */

function NextLink({
  href,
  target,
  rel,
  meta,
  description,
  disabled,
  className,
  variant,
  size,
  children = "Next",
  onClick,
  ...props
}: NextLinkProps & NextLinkVariantProps) {
  const classes = cn(
    nextLinkVariants({ variant, size }),
    disabled && "pointer-events-none opacity-50",
    className,
  )

  const content = (
    <>
      <span className="flex min-w-0 flex-col gap-0.5">
        {meta ? (
          <span className="truncate font-dotmatrix text-xs text-muted-foreground">{meta}</span>
        ) : null}
        <span className="truncate font-normal text-foreground">{children}</span>
        {description ? (
          <span className="truncate text-xs font-normal text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <span
        aria-hidden
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border/35 text-muted-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0.5 group-hover:text-foreground group-focus-visible:translate-x-0.5 group-focus-visible:text-foreground motion-reduce:transition-none [&_svg]:size-4"
      >
        <ChevronRightIcon />
      </span>
    </>
  )

  if (href) {
    return (
      <a
        data-slot="next-link"
        href={href}
        target={target}
        rel={rel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={classes}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault()
            return
          }
          onClick?.(event)
        }}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      data-slot="next-link"
      disabled={disabled}
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}

export { NextLink }
