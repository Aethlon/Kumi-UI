import { cn } from "@kumi/utils"

import {
  Empty,
  EmptyAction,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
} from "../empty/empty"
import { resolveIcon, useIconPack } from "@kumi/icons"
import { emptyFrameVariants, type EmptyFrameVariantProps } from "./empty-frame.variants"
import type { EmptyFrameProps } from "./empty-frame.types"

function EmptyFrame({
  label = "Empty",
  title = "Nothing here yet",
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
}: EmptyFrameProps & EmptyFrameVariantProps) {
  const pack = useIconPack()
  const InboxGlyph = resolveIcon("inbox", pack)
  const copy = description ?? children
  const glyph = icon === undefined ? <InboxGlyph size={16} aria-hidden /> : icon
  const actionNode =
    action ??
    (onAction ? (
      <EmptyAction onClick={onAction} className="max-sm:min-h-11">
        {actionLabel ?? "Create a project"}
      </EmptyAction>
    ) : null)

  return (
    <div
      data-slot="empty-frame"
      data-variant={variant ?? "default"}
      role="note"
      className={cn(
        emptyFrameVariants({ variant, size }),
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
              className="rounded-lg text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {glyph}
            </EmptyMedia>
          ) : null}
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              data-slot="empty-frame-signal"
              className="size-1.5 shrink-0 rounded-full bg-muted-foreground motion-safe:animate-pulse motion-reduce:animate-none"
            />
            <span className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
              {label}
            </span>
          </span>
          {title ? (
            <h3
              data-slot="empty-frame-title"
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

export { EmptyFrame }
