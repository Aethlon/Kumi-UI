import * as React from "react"
import {
  ArrowBendUpLeftIcon as ArrowBendUpLeft,
  CopySimpleIcon as CopySimple,
  MoreHorizontalIcon as DotsThree,
  PencilSimpleIcon as PencilSimple,
  PushPinIcon as PushPin,
  TrashIcon as Trash,
} from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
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
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  onKeyDown,
  onClickCapture,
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
    if (copyText && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(copyText)
      } catch {
        /* clipboard unavailable — the callback still reports the attempt */
      }
    }
    onCopy?.()
  }

  const [open, setOpen] = React.useState(false)
  // Long-press shortcut: holding the trigger (or Shift+F10 / ContextMenu
  // while it is focused) opens the same menu a click opens. The click that
  // follows a committed hold is swallowed so the menu does not toggle shut.
  // Delete still requires choosing the item — never a direct gesture.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => setOpen(true),
  })

  return (
    <span
      data-slot="message-menu"
      data-pressing={pressing || undefined}
      className={cn(messageMenuVariants({ variant, size }), "relative", className)}
      onPointerDown={(event) => {
        handlers.onPointerDown(event)
        onPointerDown?.(event)
      }}
      onPointerMove={(event) => {
        handlers.onPointerMove(event)
        onPointerMove?.(event)
      }}
      onPointerUp={(event) => {
        handlers.onPointerUp(event)
        onPointerUp?.(event)
      }}
      onPointerCancel={(event) => {
        handlers.onPointerCancel(event)
        onPointerCancel?.(event)
      }}
      onPointerLeave={(event) => {
        handlers.onPointerLeave(event)
        onPointerLeave?.(event)
      }}
      onKeyDown={(event) => {
        handlers.onKeyDown(event)
        onKeyDown?.(event)
      }}
      onClickCapture={(event) => {
        handlers.onClickCapture(event)
        onClickCapture?.(event)
      }}
      {...props}
    >
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size={size === "sm" ? "icon-sm" : "icon"}
              aria-label={label}
              className="min-h-11 min-w-11 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] sm:min-h-8 sm:min-w-8"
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
      <span
        aria-hidden
        data-slot="message-menu-hold-progress"
        className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-brand/70"
        style={{
          transform: `scaleX(${pressing ? 1 : 0})`,
          transition: pressing
            ? `transform ${threshold}ms linear`
            : "transform 120ms var(--ease-snappy)",
        }}
      />
    </span>
  )
}

export { MessageMenu }
