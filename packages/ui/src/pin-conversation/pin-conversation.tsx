import * as React from "react"

import { PushPinIcon as PushPin } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  pinConversationVariants,
  type PinConversationVariantProps,
} from "./pin-conversation.variants"
import type { PinConversationProps } from "./pin-conversation.types"

function PinConversation({
  pinned,
  defaultPinned = false,
  onPinnedChange,
  conversationName,
  pinLabel = "Pin",
  pinnedLabel = "Pinned",
  showBadge = true,
  variant,
  size,
  className,
  children,
  ...props
}: PinConversationProps & PinConversationVariantProps) {
  const [internal, setInternal] = React.useState(defaultPinned)
  const pinnedValue = pinned ?? internal
  const scope = conversationName ? ` ${conversationName}` : ""
  /* Badge exit is staged: on unpin it plays s02-pop-out (faster, --ease-exit)
     for 180ms before unmounting, so it never vanishes instantly. */
  const [badgeLeaving, setBadgeLeaving] = React.useState(false)
  const wasPinnedRef = React.useRef(pinnedValue)

  React.useEffect(() => {
    if (pinnedValue) {
      wasPinnedRef.current = true
      setBadgeLeaving(false)
      return
    }
    if (!wasPinnedRef.current) return
    wasPinnedRef.current = false
    setBadgeLeaving(true)
    const timer = window.setTimeout(() => setBadgeLeaving(false), 180)
    return () => window.clearTimeout(timer)
  }, [pinnedValue])

  function toggle() {
    const next = !pinnedValue
    if (pinned === undefined) setInternal(next)
    onPinnedChange?.(next)
  }

  return (
    <span
      data-slot="pin-conversation"
      data-pinned={pinnedValue || undefined}
      className={cn(pinConversationVariants({ variant, size }), className)}
      {...props}
    >
      <Button
        type="button"
        size={size === "sm" ? "sm" : "default"}
        variant={pinnedValue ? "secondary" : "outline"}
        aria-pressed={pinnedValue}
        aria-label={`${pinnedValue ? "Unpin" : "Pin"} conversation${scope}`}
        onClick={toggle}
        className="min-h-11 active:scale-[0.98] sm:min-h-7"
      >
        <PushPin
          key={pinnedValue ? "pinned" : "unpinned"}
          size={16}
          weight={pinnedValue ? "fill" : "light"}
          aria-hidden
          className={cn(
            pinnedValue ? "text-rx-amber" : undefined,
            "animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
          )}
        />
        {children ?? (pinnedValue ? pinnedLabel : pinLabel)}
      </Button>
      {showBadge && (pinnedValue || badgeLeaving) ? (
        <Badge
          variant="outline"
          data-slot="pin-conversation-badge"
          data-badge-state={badgeLeaving && !pinnedValue ? "leaving" : "in"}
          className={cn(
            "border-transparent bg-rx-amber/15 font-dotmatrix text-rx-amber",
            badgeLeaving && !pinnedValue
              ? "s02-pop-out motion-reduce:animate-none"
              : "animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none",
          )}
          aria-hidden
        >
          PINNED
        </Badge>
      ) : null}
    </span>
  )
}

export { PinConversation }
