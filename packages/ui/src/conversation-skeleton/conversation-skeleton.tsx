import { cn } from "@kumi/utils"

import { MessageSkeleton } from "../message-skeleton/message-skeleton"
import { Skeleton } from "../skeleton/skeleton"
import {
  conversationSkeletonVariants,
  type ConversationSkeletonVariantProps,
} from "./conversation-skeleton.variants"
import type { ConversationSkeletonProps } from "./conversation-skeleton.types"

function ConversationSkeleton({
  messages = 3,
  showHeader = true,
  showComposer = true,
  className,
  variant,
  size,
  ...props
}: ConversationSkeletonProps & ConversationSkeletonVariantProps) {
  const count = Math.max(0, messages)

  return (
    <div
      data-slot="conversation-skeleton"
      data-messages={count}
      role="status"
      aria-busy={true}
      aria-label="Loading conversation"
      className={cn(conversationSkeletonVariants({ variant, size }), className)}
      {...props}
    >
      <span className="sr-only">Loading conversation</span>
      <div aria-hidden className="flex min-w-0 flex-col gap-4">
        {showHeader ? (
          <div data-conversation-skeleton-header className="flex items-center gap-2.5 border-b border-border/35 pb-3">
            <Skeleton className="size-8 shrink-0 rounded-lg" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Skeleton className="h-3 w-32 rounded-full" />
              <Skeleton className="h-2.5 w-20 rounded-full" />
            </div>
            <Skeleton className="h-7 w-16 shrink-0 rounded-lg" />
          </div>
        ) : null}
        {Array.from({ length: count }, (_, index) => (
          <MessageSkeleton
            key={index}
            lines={index % 2 === 0 ? 2 : 1}
            align={index % 2 === 0 ? "start" : "end"}
          />
        ))}
        {showComposer ? (
          <div
            data-conversation-skeleton-composer
            className="flex items-center gap-2 border-t border-border/35 pt-3"
          >
            <Skeleton className="h-10 min-w-0 flex-1 rounded-lg" />
            <Skeleton className="size-10 shrink-0 rounded-lg" />
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { ConversationSkeleton }
