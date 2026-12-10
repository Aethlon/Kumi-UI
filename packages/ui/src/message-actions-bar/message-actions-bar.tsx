import { ArrowBendUpLeft } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { MessageActions } from "../message-actions/message-actions"
import {
  messageActionsBarVariants,
  type MessageActionsBarVariantProps,
} from "./message-actions-bar.variants"
import type { MessageActionsBarProps } from "./message-actions-bar.types"

function MessageActionsBar({
  text,
  onCopy,
  onRegenerate,
  onFeedback,
  onReply,
  revealOnHover = true,
  className,
  variant,
  size,
  ...props
}: MessageActionsBarProps & MessageActionsBarVariantProps) {
  return (
    <div
      data-slot="message-actions-bar"
      role="toolbar"
      aria-label="Message actions bar"
      className={cn(
        messageActionsBarVariants({ variant, size }),
        revealOnHover &&
          "md:translate-y-0.5 md:opacity-0 md:group-focus-within/message:translate-y-0 md:group-focus-within/message:opacity-100 md:group-hover/message:translate-y-0 md:group-hover/message:opacity-100",
        className
      )}
      {...props}
    >
      {onReply ? (
        <IconButton
          label="Reply"
          onClick={onReply}
          icon={<ArrowBendUpLeft size={15} weight="light" />}
          className="size-10 text-muted-foreground sm:size-8"
        />
      ) : null}
      <MessageActions
        text={text}
        onCopy={onCopy}
        onRegenerate={onRegenerate}
        onFeedback={onFeedback}
        revealOnHover={false}
      />
    </div>
  )
}

export { MessageActionsBar }
