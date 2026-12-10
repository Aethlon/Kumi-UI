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
  return (
    <div
      data-slot="message-bubble-group"
      data-align={align}
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    >
      {label || time ? (
        <div
          className={cn(
            "flex items-center gap-1.5 px-1 text-xs font-normal text-muted-foreground",
            align === "end" && "justify-end",
          )}
        >
          {label ? <span className="text-foreground/80">{label}</span> : null}
          {label && time ? <span aria-hidden>·</span> : null}
          {time ? <span className="font-dotmatrix">{time}</span> : null}
        </div>
      ) : null}
      <BubbleGroup className={messageBubbleGroupVariants({ variant, align })}>{children}</BubbleGroup>
    </div>
  )
}

export { MessageBubbleGroup }
