import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { chatBubbleVariants, type ChatBubbleVariantProps } from "./chat-bubble.variants"
import type { ChatBubbleProps } from "./chat-bubble.types"

const toneBubble = {
  user: { variant: "default", align: "end" },
  assistant: { variant: "secondary", align: "start" },
  system: { variant: "outline", align: "start" },
  tool: { variant: "tinted", align: "start" },
} as const

function ChatBubble({
  tone = "assistant",
  className,
  children,
  ...props
}: ChatBubbleProps & ChatBubbleVariantProps) {
  const resolvedTone = tone ?? "assistant"
  const bubble = toneBubble[resolvedTone]

  return (
    <div
      data-slot="chat-bubble"
      data-tone={resolvedTone}
      className={cn(chatBubbleVariants({ tone: resolvedTone }), className)}
      {...props}
    >
      <Bubble variant={bubble.variant} align={bubble.align}>
        <BubbleContent>
          {/* Tone is carried by alignment and tint; this printed word keeps
              color from being the only signal for assistive tech. */}
          <span className="sr-only">{resolvedTone} message: </span>
          {children}
        </BubbleContent>
      </Bubble>
    </div>
  )
}

export { ChatBubble }
