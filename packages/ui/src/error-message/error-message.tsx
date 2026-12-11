import {
  ArrowClockwiseIcon as ArrowClockwise,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Button } from "../button/button"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { errorMessageVariants, type ErrorMessageVariantProps } from "./error-message.variants"
import type { ErrorMessageProps } from "./error-message.types"

function ErrorMessage({
  className,
  tone,
  size,
  message,
  title,
  sender,
  time,
  avatarLabel,
  align = "start",
  onRetry,
  retryLabel = "Retry",
  children,
  ...props
}: ErrorMessageProps & ErrorMessageVariantProps) {
  const body = children ?? message

  return (
    <div
      data-slot="error-message"
      data-tone={tone ?? "destructive"}
      className={cn(errorMessageVariants({ tone, size }), className)}
      {...props}
    >
      <Message align={align}>
        {avatarLabel ? <MessageAvatar label={sender}>{avatarLabel}</MessageAvatar> : null}
        <MessageContent>
          {sender || time ? (
            <MessageHeader>
              {sender ? <span className="text-foreground/80">{sender}</span> : null}
              {sender && time ? <span aria-hidden>·</span> : null}
              {time ? <span className="font-dotmatrix">{time}</span> : null}
            </MessageHeader>
          ) : null}
          <Bubble variant="destructive" align={align}>
            <BubbleContent>
              <span role="alert" className="flex min-w-0 items-start gap-2">
                <WarningCircle
                  size={16}
                  weight="light"
                  className="mt-0.5 shrink-0 text-destructive"
                  aria-hidden
                />
                <span className="sr-only">{tone === "muted" ? "Heads up: " : "Error: "}</span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  {title ? <span className="text-foreground">{title}</span> : null}
                  <span className="text-muted-foreground">{body}</span>
                </span>
              </span>
            </BubbleContent>
          </Bubble>
          {onRetry ? (
            <div className="flex px-1 group-data-[align=end]/message:justify-end">
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={onRetry}
                className="min-h-11 border-border/35 bg-card text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground active:bg-accent sm:min-h-7"
              >
                <ArrowClockwise size={16} weight="light" data-icon="inline-start" aria-hidden />
                {retryLabel}
              </Button>
            </div>
          ) : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { ErrorMessage }
