import * as React from "react"

import { cn } from "@kumi/utils"

import { BubbleGroup } from "../bubble/bubble"
import { messageBubbleGroupVariants, type MessageBubbleGroupVariantProps } from "./message-bubble-group.variants"
import type { MessageBubbleGroupProps } from "./message-bubble-group.types"

function MessageBubbleGroup({
  label,
  time,
  variant,
  align = "start",
  className,
  children,
  ...props
}: MessageBubbleGroupProps & MessageBubbleGroupVariantProps) {
  const count = React.Children.count(children)

  return (
    <div
      data-slot="message-bubble-group"
      data-align={align}
      data-count={count}
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    >
      {label || time ? (
        /* Keyed by align+label+time: a header change remounts through the
           fade instead of snapping. Reduced motion collapses it instantly.
           Bubbles keep their own s02-pop-in enter from the Bubble surface. */
        <div
          key={`${align}:${label ?? ""}:${time ?? ""}`}
          className={cn(
            "flex min-w-0 items-center gap-1.5 px-1 text-xs font-normal text-muted-foreground s02-overlay-in",
            align === "end" && "justify-end",
          )}
        >
          {label ? <span className="min-w-0 truncate text-foreground/80">{label}</span> : null}
          {label && time ? <span aria-hidden className="shrink-0">·</span> : null}
          {time ? <span className="shrink-0 font-dotmatrix tabular-nums">{time}</span> : null}
        </div>
      ) : null}
      <BubbleGroup className={messageBubbleGroupVariants({ variant, align })}>{children}</BubbleGroup>
    </div>
  )
}

export { MessageBubbleGroup }
