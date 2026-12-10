import { cn } from "@kumi/utils"

import { chatFooterVariants, type ChatFooterVariantProps } from "./chat-footer.variants"
import type { ChatFooterProps } from "./chat-footer.types"

function ChatFooter({
  hint,
  variant,
  size,
  className,
  children,
  ...props
}: ChatFooterProps & ChatFooterVariantProps) {
  return (
    <footer
      data-slot="chat-footer"
      className={cn(chatFooterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex w-full min-w-0 items-center gap-2">{children}</div>
      {hint ? (
        <div className="flex justify-end px-1">
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground">{hint}</span>
        </div>
      ) : null}
    </footer>
  )
}

export { ChatFooter }
