import { cn } from "@kumi/utils"

import { ChatFooter } from "../chat-footer/chat-footer"
import { ChatHeader } from "../chat-header/chat-header"
import { ChatInputBar } from "../chat-input-bar/chat-input-bar"
import { MessageList } from "../message-list/message-list"
import { chatRoomVariants, type ChatRoomVariantProps } from "./chat-room.variants"
import type { ChatRoomProps } from "./chat-room.types"

function ChatRoom({
  title,
  subtitle,
  presence,
  initials,
  headerActions,
  footerHint,
  inputPlaceholder,
  inputDisabled,
  sendDisabled,
  onSend,
  variant,
  className,
  children,
  ...props
}: ChatRoomProps & ChatRoomVariantProps) {
  return (
    <div
      data-slot="chat-room"
      className={cn(chatRoomVariants({ variant }), className)}
      {...props}
    >
      <ChatHeader
        title={title}
        subtitle={subtitle}
        presence={presence}
        initials={initials}
        actions={headerActions}
      />
      <MessageList className="min-h-0 flex-1 overscroll-contain px-3 py-2">{children}</MessageList>
      <ChatFooter hint={footerHint}>
        <ChatInputBar
          placeholder={inputPlaceholder}
          disabled={inputDisabled}
          sendDisabled={sendDisabled}
          onSubmit={onSend}
        />
      </ChatFooter>
    </div>
  )
}

export { ChatRoom }
