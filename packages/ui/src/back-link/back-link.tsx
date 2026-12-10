import { ChevronLeftIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { backLinkVariants, type BackLinkVariantProps } from "./back-link.variants"
import type { BackLinkProps } from "./back-link.types"

/*
 * BackLink - returns to the previous view. Renders an anchor when `href`
 * is set and a button otherwise, so it works for both routing and local
 * history state. Disabled anchors use aria-disabled and drop out of the
 * tab order.
 */

function BackLink({
  href,
  target,
  rel,
  disabled,
  className,
  variant,
  size,
  children = "Back",
  onClick,
  ...props
}: BackLinkProps & BackLinkVariantProps) {
  const classes = cn(
    backLinkVariants({ variant, size }),
    disabled && "pointer-events-none opacity-50",
    className,
  )
  const content = (
    <>
      <ChevronLeftIcon data-icon="inline-start" aria-hidden />
      {children}
    </>
  )

  if (href) {
    return (
      <a
        data-slot="back-link"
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
      data-slot="back-link"
      disabled={disabled}
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}

export { BackLink }
