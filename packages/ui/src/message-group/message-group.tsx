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

  return (
    <section
      data-slot="message-group"
      data-align={align}
      className={cn(messageGroupVariants({ variant, align }), className)}
      {...props}
    >
      {showDivider ? (
        <div className="mb-3 flex items-center gap-3 px-1">
          <span aria-hidden className="h-px flex-1 bg-border/35" />
          <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {label ?? time ?? "Conversation"}
          </span>
          <span aria-hidden className="h-px flex-1 bg-border/35" />
        </div>
      ) : label || time ? (
        <div className="mb-2 flex items-center gap-2 px-1">
          {initials ? (
            <Avatar size="sm" className="rounded-lg">
              <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-[0.65rem] text-muted-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
          ) : null}
          {label ? <span className="truncate text-sm font-normal text-foreground/80">{label}</span> : null}
          {time ? (
            <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{time}</span>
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
