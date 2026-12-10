import * as React from "react"

import {
  CircleCheckIcon,
  InfoIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"

import { stickyBannerVariants, type StickyBannerVariantProps } from "./sticky-banner.variants"
import type { StickyBannerProps } from "./sticky-banner.types"

const TONE_ICONS: Record<NonNullable<StickyBannerVariantProps["variant"]>, React.ReactNode> = {
  default: null,
  brand: <InfoIcon aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<StickyBannerVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  brand: "text-brand",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

/** Reduced motion collapses the exit animation, so the banner unmounts at once. */
function prefersReducedMotion() {
  return (
    typeof window === "undefined" ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  )
}

/**
 * Keeps the banner mounted through its exit animation. The primitive-less
 * banner owns the same lifecycle a Base UI part would: `data-open` while
 * entering, `data-closed` while leaving, unmount only after the tween ends.
 */
function useBannerPresence(open: boolean) {
  const [present, setPresent] = React.useState(open)
  const [exiting, setExiting] = React.useState(false)

  React.useEffect(() => {
    if (open) {
      setPresent(true)
      setExiting(false)
      return
    }
    if (!present) return
    if (prefersReducedMotion()) {
      setPresent(false)
      setExiting(false)
      return
    }
    setExiting(true)
  }, [open, present])

  const onAnimationEnd = React.useCallback(() => {
    if (!exiting) return
    setPresent(false)
    setExiting(false)
  }, [exiting])

  // Fallback: if the exit animation never fires (interrupted, display none,
  // reduced-motion override), still unmount after the longest exit tween.
  React.useEffect(() => {
    if (!exiting) return
    const timer = window.setTimeout(() => {
      setPresent(false)
      setExiting(false)
    }, 400)
    return () => window.clearTimeout(timer)
  }, [exiting])

  return { mounted: present || open, exiting, onAnimationEnd }
}

function StickyBanner({
  title,
  icon,
  badgeLabel,
  action,
  actionLabel,
  actionHref,
  onAction,
  dismissible = true,
  dismissLabel = "Dismiss sticky banner",
  open,
  defaultOpen = true,
  onDismiss,
  onOpenChange,
  variant,
  size,
  className,
  children,
  onAnimationEnd,
  ...props
}: StickyBannerProps & StickyBannerVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const visible = open ?? internalOpen
  const { mounted, exiting, onAnimationEnd: onExitEnd } = useBannerPresence(visible)

  if (!mounted) return null

  const tone = variant ?? "default"
  const glyph = icon === undefined ? TONE_ICONS[tone] : icon

  const trailing =
    action ??
    (actionLabel ? (
      actionHref ? (
        <Button
          size="sm"
          variant="secondary"
          className="min-h-11 -my-2"
          render={<a href={actionHref} />}
          onClick={() => onAction?.()}
        >
          {actionLabel}
        </Button>
      ) : (
        <Button
          size="sm"
          variant="secondary"
          type="button"
          className="min-h-11 -my-2"
          onClick={() => onAction?.()}
        >
          {actionLabel}
        </Button>
      )
    ) : null)

  return (
    <div
      data-slot="sticky-banner"
      data-variant={tone}
      data-open={exiting ? undefined : true}
      data-closed={exiting ? true : undefined}
      role="region"
      className={cn(stickyBannerVariants({ variant, size }), className)}
      onAnimationEnd={(event) => {
        onAnimationEnd?.(event)
        if (event.target === event.currentTarget) onExitEnd()
      }}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="sticky-banner-icon"
          aria-hidden
          className={cn("shrink-0 [&>svg]:size-4", TONE_TEXT[tone])}
        >
          {glyph}
        </span>
      ) : null}
      <p data-slot="sticky-banner-content" className="min-w-0 flex-1 text-balance">
        {badgeLabel ? (
          <Badge
            variant="secondary"
            className="font-dotmatrix mr-2 align-middle tracking-wide uppercase"
          >
            {badgeLabel}
          </Badge>
        ) : null}
        {title ? <span className="text-foreground">{title}</span> : null}
        {title && children ? " " : null}
        {children ? <span className="text-muted-foreground">{children}</span> : null}
      </p>
      {trailing ? (
        <div data-slot="sticky-banner-action" className="flex shrink-0 flex-wrap items-center gap-1.5">
          {trailing}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={dismissLabel}
          data-slot="sticky-banner-dismiss"
          className="-my-2 size-11 shrink-0"
          onClick={() => {
            setInternalOpen(false)
            onOpenChange?.(false)
            onDismiss?.()
          }}
        >
          <XIcon aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { StickyBanner }
