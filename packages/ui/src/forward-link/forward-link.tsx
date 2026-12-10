import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { forwardLinkVariants, type ForwardLinkVariantProps } from "./forward-link.variants"
import type { ForwardLinkProps } from "./forward-link.types"

/*
 * ForwardLink - advances to the next view in a stack (the counterpart of
 * BackLink). Renders an anchor when `href` is set and a button otherwise.
 * Disabled anchors use aria-disabled and drop out of the tab order.
 */

function ForwardLink({
  href,
  target,
  rel,
  disabled,
  className,
  variant,
  size,
  children = "Forward",
  onClick,
  ...props
}: ForwardLinkProps & ForwardLinkVariantProps) {
  const classes = cn(
    forwardLinkVariants({ variant, size }),
    disabled && "pointer-events-none opacity-50",
    className,
  )
  const content = (
    <>
      {children}
      <ChevronRightIcon data-icon="inline-end" aria-hidden />
    </>
  )

  if (href) {
    return (
      <a
        data-slot="forward-link"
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
      data-slot="forward-link"
      disabled={disabled}
      className={classes}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}

export { ForwardLink }
