import { ArrowBendUpLeft, CopySimple, DotsThree, PencilSimple, PushPin, Trash } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { messageMenuVariants, type MessageMenuVariantProps } from "./message-menu.variants"
import type { MessageMenuProps } from "./message-menu.types"

function MessageMenu({
  label = "Message actions menu",
  copyText,
  onCopy,
  onReply,
  onEdit,
  onPin,
  pinned = false,
  onDelete,
  align = "end",
  className,
  variant,
  size = "md",
  ...props
}: MessageMenuProps & MessageMenuVariantProps) {
  const hasHandlers =
    onCopy !== undefined || copyText !== undefined || onReply !== undefined ||
    onEdit !== undefined || onPin !== undefined || onDelete !== undefined

  const showCopy = hasHandlers ? onCopy !== undefined || copyText !== undefined : true
  const showReply = hasHandlers ? onReply !== undefined : true
  const showEdit = hasHandlers ? onEdit !== undefined : true
  const showPin = hasHandlers ? onPin !== undefined : true
  const showDelete = hasHandlers ? onDelete !== undefined : true

  async function copy() {
    if (copyText) {
      try {
        await navigator.clipboard.writeText(copyText)
      } catch {
        /* clipboard unavailable */
      }
    }
    onCopy?.()
  }

  return (
    <span
      data-slot="message-menu"
      className={cn(messageMenuVariants({ variant, size }), className)}
      {...props}
    >
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size={size === "sm" ? "icon-sm" : "icon"}
              aria-label={label}
              className="text-muted-foreground hover:text-foreground"
            />
          }
        >
          <DotsThree size={16} weight="light" aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>
          {showCopy ? (
            <DropdownMenuItem onClick={copy}>
              <CopySimple size={15} weight="light" aria-hidden />
              Copy
            </DropdownMenuItem>
          ) : null}
          {showReply ? (
            <DropdownMenuItem onClick={onReply}>
              <ArrowBendUpLeft size={15} weight="light" aria-hidden />
              Reply
            </DropdownMenuItem>
          ) : null}
          {showEdit ? (
            <DropdownMenuItem onClick={onEdit}>
              <PencilSimple size={15} weight="light" aria-hidden />
              Edit
            </DropdownMenuItem>
          ) : null}
          {showPin ? (
            <DropdownMenuItem onClick={onPin}>
              <PushPin size={15} weight="light" aria-hidden />
              {pinned ? "Unpin" : "Pin"}
            </DropdownMenuItem>
          ) : null}
          {showDelete ? <DropdownMenuSeparator /> : null}
          {showDelete ? (
            <DropdownMenuItem variant="destructive" onClick={onDelete}>
              <Trash size={15} weight="light" aria-hidden />
              Delete
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  )
}

export { MessageMenu }
