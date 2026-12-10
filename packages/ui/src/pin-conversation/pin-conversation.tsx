import * as React from "react"

import { PushPin } from "@phosphor-icons/react"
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
      >
        <PushPin
          size={16}
          weight={pinnedValue ? "fill" : "light"}
          aria-hidden
          className={pinnedValue ? "text-rx-amber" : undefined}
        />
        {children ?? (pinnedValue ? pinnedLabel : pinLabel)}
      </Button>
      {pinnedValue && showBadge ? (
        <Badge
          variant="outline"
          data-slot="pin-conversation-badge"
          className="border-transparent bg-rx-amber/15 font-dotmatrix text-rx-amber"
          aria-hidden
        >
          PINNED
        </Badge>
      ) : null}
    </span>
  )
}

export { PinConversation }
