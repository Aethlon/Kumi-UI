import { cn } from "@kumi/utils"

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "../empty/empty"
import { InfoIcon } from "@kumi/icons"
import { infoFrameVariants, type InfoFrameVariantProps } from "./info-frame.variants"
import type { InfoFrameProps } from "./info-frame.types"

function InfoFrame({
  label = "Info",
  title = "Good to know",
  description,
  action,
  onAction,
  actionLabel,
  icon,
  variant,
  size,
  className,
  children,
  ...props
}: InfoFrameProps & InfoFrameVariantProps) {
  const copy = description ?? children
  const glyph = icon === undefined ? <InfoIcon aria-hidden /> : icon
  const actionNode =
    action ??
    (onAction ? (
      <EmptyAction
        onClick={onAction}
        className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
      >
        {actionLabel ?? "Got it"}
      </EmptyAction>
    ) : null)

  return (
    <div
      data-slot="info-frame"
      role="note"
      className={cn(infoFrameVariants({ variant, size }), className)}
      {...props}
    >
      <Empty className="s02-list-in gap-3 p-0">
        <EmptyHeader className="gap-2.5">
          {glyph ? (
            <EmptyMedia variant="icon" className="rounded-lg text-rx-sky">
              {glyph}
            </EmptyMedia>
          ) : null}
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              data-slot="info-frame-signal"
              className="s02-breathe size-1.5 shrink-0 rounded-full bg-rx-sky"
            />
            <span className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
              {label}
            </span>
          </span>
          {title ? (
            <h3
              data-slot="info-frame-title"
              className="text-base font-semibold tracking-tight text-balance text-foreground"
            >
              {title}
            </h3>
          ) : null}
        </EmptyHeader>
        {copy ? <EmptyDescription className="max-w-sm">{copy}</EmptyDescription> : null}
        {actionNode ? <EmptyContent>{actionNode}</EmptyContent> : null}
      </Empty>
    </div>
  )
}

export { InfoFrame }
