import { ArrowDown } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { scrollToBottomButtonVariants, type ScrollToBottomButtonVariantProps } from "./scroll-to-bottom-button.variants"
import type { ScrollToBottomButtonProps } from "./scroll-to-bottom-button.types"

function ScrollToBottomButton({
  visible = true,
  unreadCount = 0,
  label = "Scroll to bottom",
  onScrollToBottom,
  variant,
  size,
  className,
  children,
  ...props
}: ScrollToBottomButtonProps & ScrollToBottomButtonVariantProps) {
  if (!visible) return null

  const unread = Math.max(0, Math.floor(unreadCount))
  const accessibleLabel =
    unread > 0 ? `${label}, ${unread} unread message${unread === 1 ? "" : "s"}` : label

  return (
    <Button
      type="button"
      data-slot="scroll-to-bottom-button"
      variant={variant === "quiet" ? "ghost" : "secondary"}
      size={size === "sm" ? "icon-sm" : "icon-lg"}
      aria-label={accessibleLabel}
      onClick={() => onScrollToBottom?.()}
      className={cn(scrollToBottomButtonVariants({ variant, size }), className)}
      {...props}
    >
      <ArrowDown size={18} weight="light" aria-hidden />
      {children}
      {unread > 0 ? (
        <Badge
          data-slot="scroll-to-bottom-unread"
          className="absolute -top-1.5 -right-1.5 h-4 min-w-4 px-1 font-dotmatrix text-[0.6rem] tabular-nums"
        >
          {unread > 99 ? "99+" : unread}
        </Badge>
      ) : null}
    </Button>
  )
}

export { ScrollToBottomButton }
