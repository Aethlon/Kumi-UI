import * as React from "react"
import { ArrowDownIcon as ArrowDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { scrollToBottomButtonVariants, type ScrollToBottomButtonVariantProps } from "./scroll-to-bottom-button.variants"
import type { ScrollToBottomButtonProps } from "./scroll-to-bottom-button.types"

/** Exit tier duration (`--duration-exit`); the button stays mounted this
 * long with `data-closed` so the exit tween finishes before unmount. */
const EXIT_MS = 320

function ScrollToBottomButton({
  visible = true,
  unreadCount = 0,
  label = "Scroll to bottom",
  onScrollToBottom,
  variant,
  size,
  className,
  children,
  disabled,
  ...props
}: ScrollToBottomButtonProps & ScrollToBottomButtonVariantProps) {
  // Presence: mounting is instant on show (pop-in), but hiding keeps the
  // button mounted through its pop-out exit, then unmounts. An initially
  // hidden button never mounts, and re-showing mid-exit cancels the timer.
  const [present, setPresent] = React.useState(visible)

  React.useEffect(() => {
    if (visible) {
      setPresent(true)
      return
    }
    const timer = window.setTimeout(() => setPresent(false), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!present) return null

  const unread = Math.max(0, Math.floor(unreadCount))
  const accessibleLabel =
    unread > 0 ? `${label}, ${unread} unread message${unread === 1 ? "" : "s"}` : label

  return (
    <Button
      type="button"
      data-slot="scroll-to-bottom-button"
      data-open={visible || undefined}
      data-closed={!visible || undefined}
      variant={variant === "quiet" ? "ghost" : "secondary"}
      size={size === "sm" ? "icon-sm" : "icon-lg"}
      aria-label={accessibleLabel}
      disabled={disabled || !visible}
      onClick={() => onScrollToBottom?.()}
      className={cn(
        "data-open:s02-pop-in data-closed:s02-pop-out motion-reduce:animate-none",
        scrollToBottomButtonVariants({ variant, size }),
        className
      )}
      {...props}
    >
      <ArrowDown size={18} weight="light" aria-hidden />
      {children}
      {unread > 0 ? (
        <Badge
          key={unread}
          data-slot="scroll-to-bottom-unread"
          className="s02-check-pop absolute -top-1.5 -right-1.5 h-4 min-w-4 px-1 font-dotmatrix text-[0.6rem] tabular-nums"
        >
          {unread > 99 ? "99+" : unread}
        </Badge>
      ) : null}
    </Button>
  )
}

export { ScrollToBottomButton }
