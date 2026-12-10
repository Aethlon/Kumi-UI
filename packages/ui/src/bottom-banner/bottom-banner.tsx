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

import { bottomBannerVariants, type BottomBannerVariantProps } from "./bottom-banner.variants"
import type { BottomBannerProps } from "./bottom-banner.types"

const TONE_ICONS: Record<NonNullable<BottomBannerVariantProps["variant"]>, React.ReactNode> = {
  default: null,
  brand: <InfoIcon aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<BottomBannerVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  brand: "text-brand",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

function BottomBanner({
  title,
  icon,
  badgeLabel,
  action,
  actionLabel,
  actionHref,
  onAction,
  dismissible = true,
  dismissLabel = "Dismiss bottom banner",
  open,
  defaultOpen = true,
  onDismiss,
  onOpenChange,
  variant,
  size,
  fixed,
  className,
  children,
  ...props
}: BottomBannerProps & BottomBannerVariantProps) {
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
      data-slot="bottom-banner"
      data-variant={tone}
      data-fixed={fixed ? "true" : undefined}
      role="region"
      className={cn(bottomBannerVariants({ variant, size, fixed }), className)}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="bottom-banner-icon"
          aria-hidden
          className={cn("shrink-0 [&>svg]:size-4", TONE_TEXT[tone])}
        >
          {glyph}
        </span>
      ) : null}
      <p data-slot="bottom-banner-content" className="min-w-0 flex-1 text-balance">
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
        <div data-slot="bottom-banner-action" className="flex shrink-0 flex-wrap items-center gap-1.5">
          {trailing}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={dismissLabel}
          data-slot="bottom-banner-dismiss"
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

export { BottomBanner }
