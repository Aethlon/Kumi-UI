import { cn } from "@kumi/utils"

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "../empty/empty"
import { OctagonXIcon } from "@kumi/icons"
import { errorFrameVariants, type ErrorFrameVariantProps } from "./error-frame.variants"
import type { ErrorFrameProps } from "./error-frame.types"

function ErrorFrame({
  label = "Error",
  title = "Something went wrong",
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
}: ErrorFrameProps & ErrorFrameVariantProps) {
  const copy = description ?? children
  const glyph = icon === undefined ? <OctagonXIcon aria-hidden /> : icon
  const actionNode =
    action ??
    (onAction ? (
      <EmptyAction onClick={onAction} className="max-sm:min-h-11">
        {actionLabel ?? "Try again"}
      </EmptyAction>
    ) : null)

  return (
    <div
      data-slot="error-frame"
      data-variant={variant ?? "default"}
      role="alert"
      className={cn(
        errorFrameVariants({ variant, size }),
        "s02-pop-in [animation-duration:var(--duration-menu)] motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      <Empty className="gap-3 p-0">
        <EmptyHeader className="gap-2.5">
          {glyph ? (
            <EmptyMedia
              variant="icon"
              className="rounded-lg text-rx-rose transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {glyph}
            </EmptyMedia>
          ) : null}
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              data-slot="error-frame-signal"
              className="size-1.5 shrink-0 rounded-full bg-rx-rose motion-safe:animate-pulse motion-reduce:animate-none"
            />
            <span className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
              {label}
            </span>
          </span>
          {title ? (
            <h3
              data-slot="error-frame-title"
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

export { ErrorFrame }
