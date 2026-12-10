import { cn } from "@kumi/utils"

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "../empty/empty"
import { CircleCheckIcon } from "@kumi/icons"
import { successFrameVariants, type SuccessFrameVariantProps } from "./success-frame.variants"
import type { SuccessFrameProps } from "./success-frame.types"

function SuccessFrame({
  label = "Success",
  title = "All done",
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
}: SuccessFrameProps & SuccessFrameVariantProps) {
  const copy = description ?? children
  const glyph = icon === undefined ? <CircleCheckIcon aria-hidden /> : icon
  const actionNode =
    action ??
    (onAction ? (
      <EmptyAction onClick={onAction}>{actionLabel ?? "Continue"}</EmptyAction>
    ) : null)

  return (
    <div
      data-slot="success-frame"
      role="status"
      className={cn(successFrameVariants({ variant, size }), className)}
      {...props}
    >
      <Empty className="gap-3 p-0">
        <EmptyHeader className="gap-2.5">
          {glyph ? (
            <EmptyMedia variant="icon" className="rounded-lg text-rx-emerald">
              {glyph}
            </EmptyMedia>
          ) : null}
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              data-slot="success-frame-signal"
              className="size-1.5 shrink-0 rounded-full bg-rx-emerald motion-safe:animate-pulse motion-reduce:animate-none"
            />
            <span className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
              {label}
            </span>
          </span>
          {title ? (
            <h3
              data-slot="success-frame-title"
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

export { SuccessFrame }
