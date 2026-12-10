import { cn } from "@kumi/utils"

import { ChevronDownIcon } from "@kumi/icons"

import { skipLinkVariants, type SkipLinkVariantProps } from "./skip-link.variants"
import type { SkipLinkProps } from "./skip-link.types"

function SkipLink({
  className,
  variant,
  size,
  href = "#main-content",
  onClick,
  children,
  ...props
}: SkipLinkProps & SkipLinkVariantProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || !href.startsWith("#") || href === "#") return
    const id = href.slice(1)
    try {
      const target = document.getElementById(decodeURIComponent(id))
      if (!target) return
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1
      target.focus({ preventScroll: false })
    } catch {
      /* Malformed fragment: let the browser handle the anchor natively. */
    }
  }

  return (
    <a
      data-slot="skip-link"
      href={href}
      onClick={handleClick}
      className={cn(skipLinkVariants({ variant, size }), className)}
      {...props}
    >
      <ChevronDownIcon aria-hidden />
      {children ?? "Skip to main content"}
    </a>
  )
}

export { SkipLink }
