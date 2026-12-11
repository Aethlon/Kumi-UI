import * as React from "react"
import { ArrowUpIcon as ArrowUp } from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

function resolveScrollTarget(
  target?: React.RefObject<HTMLElement | null> | (() => HTMLElement | null),
): HTMLElement | null {
  if (!target) return null
  return typeof target === "function" ? target() : target.current
}

function BackToTop({
  threshold = 400,
  target,
  className,
  onClick,
  size = "icon",
  variant = "secondary",
  "aria-label": ariaLabel = "Back to top",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  threshold?: number
  target?: React.RefObject<HTMLElement | null> | (() => HTMLElement | null)
}) {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const container = resolveScrollTarget(target)

    if (target && !container) return

    function onScroll() {
      const top = container ? container.scrollTop : window.scrollY
      setVisible(top > threshold)
    }

    onScroll()
    const scrollHost: Window | HTMLElement = container ?? window
    scrollHost.addEventListener("scroll", onScroll, { passive: true })
    return () => scrollHost.removeEventListener("scroll", onScroll)
  }, [target, threshold])

  const scrollTop: NonNullable<React.ComponentProps<typeof Button>["onClick"]> = (
    event,
  ) => {
    onClick?.(event)
    if (event.defaultPrevented) return

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const container = resolveScrollTarget(target)
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth"

    if (container) {
      container.scrollTo({ top: 0, behavior })
    } else {
      window.scrollTo({ top: 0, behavior })
    }
  }

  return (
    <Button
      data-slot="back-to-top"
      data-visible={visible || undefined}
      size={size}
      variant={variant}
      aria-label={ariaLabel}
      onClick={scrollTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 shadow-[var(--shadow-modal)] transition-[opacity,transform] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        className,
      )}
      {...props}
    >
      <ArrowUp size={16} weight="light" />
    </Button>
  )
}

export { BackToTop }
