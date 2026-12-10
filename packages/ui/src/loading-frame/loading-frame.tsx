import { cn } from "@kumi/utils"

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "../empty/empty"
import { Spinner } from "../spinner/spinner"
import { loadingFrameVariants, type LoadingFrameVariantProps } from "./loading-frame.variants"
import type { LoadingFrameProps } from "./loading-frame.types"

function LoadingFrame({
  label = "Loading",
  title = "Working on it",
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
}: LoadingFrameProps & LoadingFrameVariantProps) {
  const copy = description ?? children
  const glyph = icon === undefined ? <Spinner aria-hidden="true" /> : icon
  const actionNode =
    action ??
    (onAction ? (
      <EmptyAction onClick={onAction} className="min-h-11 px-4 sm:min-h-7">
        {actionLabel ?? "Cancel"}
      </EmptyAction>
    ) : null)

  return (
    <div
      data-slot="loading-frame"
      role="status"
      className={cn(loadingFrameVariants({ variant, size }), className)}
      {...props}
    >
      <Empty className="gap-3 p-0">
        <EmptyHeader className="gap-2.5">
          {glyph ? (
            <EmptyMedia variant="icon" className="s02-pop-in rounded-lg text-brand">
              {glyph}
            </EmptyMedia>
          ) : null}
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              data-slot="loading-frame-signal"
              className="size-1.5 shrink-0 rounded-full bg-brand motion-safe:animate-pulse motion-reduce:animate-none"
            />
            <span
              key={String(label)}
              data-slot="loading-frame-label"
              className="s02-pop-in font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase"
            >
              {label}
            </span>
          </span>
          {title ? (
            <h3
              key={String(title)}
              data-slot="loading-frame-title"
              className="s02-pop-in text-base font-semibold tracking-tight text-balance text-foreground"
            >
              {title}
            </h3>
          ) : null}
        </EmptyHeader>
        {copy ? (
          <EmptyDescription key={String(copy)} className="s02-pop-in max-w-sm">
            {copy}
          </EmptyDescription>
        ) : null}
        {actionNode ? <EmptyContent className="s02-pop-in">{actionNode}</EmptyContent> : null}
      </Empty>
    </div>
  )
}

export { LoadingFrame }
