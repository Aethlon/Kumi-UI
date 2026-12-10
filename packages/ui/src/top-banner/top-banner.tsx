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

import { topBannerVariants, type TopBannerVariantProps } from "./top-banner.variants"
import type { TopBannerProps } from "./top-banner.types"

const TONE_ICONS: Record<NonNullable<TopBannerVariantProps["variant"]>, React.ReactNode> = {
  default: null,
  brand: <InfoIcon aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<TopBannerVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  brand: "text-brand",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

function TopBanner({
  title,
  icon,
  badgeLabel,
  action,
  actionLabel,
  actionHref,
  onAction,
  dismissible = true,
  dismissLabel = "Dismiss top banner",
  open,
  defaultOpen = true,
  onDismiss,
  onOpenChange,
  variant,
  size,
  className,
  children,
  ...props
}: TopBannerProps & TopBannerVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const visible = open ?? internalOpen

  if (!visible) return null

  const tone = variant ?? "default"
  const glyph = icon === undefined ? TONE_ICONS[tone] : icon

  const trailing =
    action ??
    (actionLabel ? (
      actionHref ? (
        <Button
          size="sm"
          variant="secondary"
          render={<a href={actionHref} />}
          onClick={() => onAction?.()}
        >
          {actionLabel}
        </Button>
      ) : (
        <Button size="sm" variant="secondary" type="button" onClick={() => onAction?.()}>
          {actionLabel}
        </Button>
      )
    ) : null)

  return (
    <div
      data-slot="top-banner"
      data-variant={tone}
      role="region"
      className={cn(topBannerVariants({ variant, size }), className)}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="top-banner-icon"
          aria-hidden
          className={cn("shrink-0 [&>svg]:size-4", TONE_TEXT[tone])}
        >
          {glyph}
        </span>
      ) : null}
      <p data-slot="top-banner-content" className="min-w-0 flex-1 text-balance">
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
        <div data-slot="top-banner-action" className="flex shrink-0 flex-wrap items-center gap-1.5">
          {trailing}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={dismissLabel}
          data-slot="top-banner-dismiss"
          className="shrink-0"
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

export { TopBanner }
