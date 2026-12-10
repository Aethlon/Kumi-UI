import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Button } from "../button/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../hover-card/hover-card"
import { hoverPanelVariants, type HoverPanelVariantProps } from "./hover-panel.variants"
import type { HoverPanelProps } from "./hover-panel.types"

function initials(label: string) {
  return label.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?"
}

function HoverPanel({
  triggerLabel = "Preview",
  title = "Preview",
  description,
  avatarLabel,
  meta,
  actionLabel,
  onAction,
  align = "center",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  children,
  className,
  variant,
  size = "md",
  ...props
}: HoverPanelProps & HoverPanelVariantProps) {
  const width = size === "sm" ? "w-64" : size === "lg" ? "w-96" : "w-80"
  return (
    <div data-slot="hover-panel" className={cn(hoverPanelVariants({ variant, size }), className)} {...props}>
      <HoverCard open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <HoverCardTrigger render={<Button variant="link" size="sm" />}>{triggerLabel}</HoverCardTrigger>
        <HoverCardContent
          align={align}
          side={side}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) motion-reduce:animate-none",
            // HoverCard ships pop-tier motion; retarget it to the menu tier
            // (docs/OVERLAY-INTERACTION.md §6) with plain longhands - no
            // !important, so the global reduced-motion collapse still wins.
            "data-open:[animation-name:s02-menu-in] data-closed:[animation-name:s02-menu-out] data-closed:[animation-duration:var(--duration-menu-exit)]",
            "max-sm:[&_button]:min-h-11"
          )}
        >
          <div className="flex items-start gap-2.5">
            <Avatar size="sm" aria-hidden="true">
              <AvatarFallback>{initials(avatarLabel ?? title)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">{title}</p>
              {description ? <p className="text-sm font-normal text-muted-foreground">{description}</p> : null}
            </div>
          </div>
          {children ? <div className="mt-2.5 text-sm font-normal text-muted-foreground">{children}</div> : null}
          {meta?.length ? (
            <dl className="mt-2.5 flex flex-col gap-1 border-t border-border/35 pt-2.5">
              {meta.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs font-normal text-muted-foreground">{row.label}</dt>
                  <dd className="font-dotmatrix text-xs text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {actionLabel ? (
            <div className="mt-2.5 flex justify-end">
              <Button size="sm" variant="secondary" onClick={onAction}>{actionLabel}</Button>
            </div>
          ) : null}
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}

export { HoverPanel }
