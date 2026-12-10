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
import { Button, buttonVariants } from "../button/button"
import { Presence } from "../presence/presence"

import { inlineBannerVariants, type InlineBannerVariantProps } from "./inline-banner.variants"
import type { InlineBannerProps } from "./inline-banner.types"

const TONE_ICONS: Record<NonNullable<InlineBannerVariantProps["variant"]>, React.ReactNode> = {
  default: null,
  brand: <InfoIcon aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<InlineBannerVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  brand: "text-brand",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

function InlineBanner({
  title,
  icon,
  badgeLabel,
  action,
  actionLabel,
  actionHref,
  onAction,
  dismissible = false,
  dismissLabel = "Dismiss inline banner",
  open,
  defaultOpen = true,
  onDismiss,
  onOpenChange,
  variant,
  size,
  className,
  children,
  ...props
}: InlineBannerProps & InlineBannerVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const visible = open ?? internalOpen

  const tone = variant ?? "default"
  const glyph = icon === undefined ? TONE_ICONS[tone] : icon

  const trailing =
    action ??
    (actionLabel ? (
      actionHref ? (
        <a
          href={actionHref}
          onClick={() => onAction?.()}
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "max-sm:h-11")}
        >
          {actionLabel}
        </a>
      ) : (
        <Button size="sm" variant="secondary" type="button" className="max-sm:h-11" onClick={() => onAction?.()}>
          {actionLabel}
        </Button>
      )
    ) : null)

  return (
    <Presence present={visible} duration={250} exitDuration={200}>
      <div
        data-slot="inline-banner"
        data-variant={tone}
        data-open={visible ? "" : undefined}
        data-closed={visible ? undefined : ""}
        role="note"
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          inlineBannerVariants({ variant, size }),
          "data-open:s02-pop-in data-open:[animation-duration:var(--duration-menu)] data-closed:s02-pop-out motion-reduce:animate-none",
          className
        )}
        {...props}
      >
        {glyph ? (
          <span
            data-slot="inline-banner-icon"
            aria-hidden
            className={cn("mt-px shrink-0 [&>svg]:size-4", TONE_TEXT[tone])}
          >
            {glyph}
          </span>
        ) : null}
        <div data-slot="inline-banner-body" className="flex min-w-0 flex-1 flex-col gap-1">
          {badgeLabel ? (
            <Badge
              variant="secondary"
              className="font-dotmatrix w-fit tracking-wide uppercase"
            >
              {badgeLabel}
            </Badge>
          ) : null}
          {title ? (
            <span data-slot="inline-banner-title" className="text-balance text-foreground">
              {title}
            </span>
          ) : null}
          {children ? (
            <div data-slot="inline-banner-content" className="min-w-0 text-balance text-muted-foreground">
              {children}
            </div>
          ) : null}
        </div>
        {trailing ? (
          <div data-slot="inline-banner-action" className="flex shrink-0 flex-wrap items-center gap-1.5">
            {trailing}
          </div>
        ) : null}
        {dismissible ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={dismissLabel}
            data-slot="inline-banner-dismiss"
            className="-mt-0.5 shrink-0 max-sm:size-11"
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
    </Presence>
  )
}

export { InlineBanner }
