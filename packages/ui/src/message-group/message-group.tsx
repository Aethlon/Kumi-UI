import * as React from "react"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { MessageGroup as BaseMessageGroup } from "../message/message"
import { messageGroupVariants, type MessageGroupVariantProps } from "./message-group.variants"
import type { MessageGroupProps } from "./message-group.types"

function MessageGroup({
  label,
  time,
  initials,
  divider = false,
  variant,
  align = "start",
  className,
  children,
  ...props
}: MessageGroupProps & MessageGroupVariantProps) {
  const showDivider = divider || variant === "divided"
  const count = React.Children.count(children)

  return (
    <section
      data-slot="message-group"
      data-align={align}
      data-divider={showDivider || undefined}
      data-count={count}
      className={cn(messageGroupVariants({ variant, align }), className)}
      {...props}
    >
      {showDivider ? (
        /* Keyed header swap: switching sender/divider remounts through the
           fade instead of snapping. Reduced motion collapses it instantly. */
        <div key="divider" className="mb-3 flex min-w-0 items-center gap-3 px-1 s02-overlay-in">
          <span aria-hidden className="h-px flex-1 bg-border/35" />
          <span className="min-w-0 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {label ?? time ?? "Conversation"}
          </span>
          <span aria-hidden className="h-px flex-1 bg-border/35" />
        </div>
      ) : label || time ? (
        <div key="sender" className="mb-2 flex min-w-0 items-center gap-2 px-1 s02-overlay-in">
          {initials ? (
            <Avatar size="sm" className="shrink-0 rounded-lg">
              <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.65rem] text-muted-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
          ) : null}
          {label ? <span className="min-w-0 truncate text-sm font-normal text-foreground/80">{label}</span> : null}
          {time ? (
            <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">{time}</span>
          ) : null}
        </div>
      ) : null}
      <BaseMessageGroup data-slot="message-group-inner" className="gap-3">
        {children}
      </BaseMessageGroup>
    </section>
  )
}

export { MessageGroup }
