import * as React from "react"

import { ArrowRight, Megaphone } from "@phosphor-icons/react"

import {
  CircleCheckIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button, buttonVariants } from "../button/button"
import { Presence } from "../presence/presence"

import { announcementBarVariants, type AnnouncementBarVariantProps } from "./announcement-bar.variants"
import type { AnnouncementBarProps } from "./announcement-bar.types"

const TONE_ICONS: Record<NonNullable<AnnouncementBarVariantProps["variant"]>, React.ReactNode> = {
  default: <Megaphone size={16} weight="light" aria-hidden />,
  brand: <Megaphone size={16} weight="light" aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<AnnouncementBarVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  brand: "text-brand",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

function AnnouncementBar({
  title,
  icon,
  badgeLabel,
  link,
  linkLabel,
  linkHref = "#",
  onLinkPress,
  dismissible = true,
  dismissLabel = "Dismiss announcement",
  open,
  defaultOpen = true,
  onDismiss,
  onOpenChange,
  variant,
  size,
  className,
  children,
  ...props
}: AnnouncementBarProps & AnnouncementBarVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const visible = open ?? internalOpen

  const tone = variant ?? "default"
  const glyph = icon === undefined ? TONE_ICONS[tone] : icon

  const trailing =
    link ??
    (linkLabel ? (
      <a
        href={linkHref}
        onClick={() => onLinkPress?.()}
        className={cn(
          buttonVariants({ variant: "link", size: "sm" }),
          "shrink-0 text-brand hover:text-brand max-sm:h-11"
        )}
      >
        {linkLabel}
        <ArrowRight data-icon="inline-end" size={14} weight="light" aria-hidden />
      </a>
    ) : null)

  return (
    <Presence present={visible} duration={250} exitDuration={200}>
      <div
        data-slot="announcement-bar"
        data-variant={tone}
        data-open={visible ? "" : undefined}
        data-closed={visible ? undefined : ""}
        role="region"
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          announcementBarVariants({ variant, size }),
          "data-open:s02-pop-in data-open:[animation-duration:var(--duration-menu)] data-closed:s02-pop-out motion-reduce:animate-none",
          className
        )}
        {...props}
      >
        {glyph ? (
          <span
            data-slot="announcement-bar-icon"
            aria-hidden
            className={cn("inline-flex shrink-0 items-center [&>svg]:size-4", TONE_TEXT[tone])}
          >
            {glyph}
          </span>
        ) : null}
        {badgeLabel ? (
          <Badge
            variant="secondary"
            className="font-dotmatrix shrink-0 tracking-wide uppercase"
          >
            {badgeLabel}
          </Badge>
        ) : null}
        <p data-slot="announcement-bar-content" className="min-w-0 text-balance">
          {title ? <span className="text-foreground">{title}</span> : null}
          {title && children ? " " : null}
          {children ? <span className="text-muted-foreground">{children}</span> : null}
        </p>
        {trailing ? (
          <span data-slot="announcement-bar-link" className="inline-flex shrink-0 items-center">
            {trailing}
          </span>
        ) : null}
        {dismissible ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={dismissLabel}
            data-slot="announcement-bar-dismiss"
            className="shrink-0 max-sm:size-11"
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

export { AnnouncementBar }
