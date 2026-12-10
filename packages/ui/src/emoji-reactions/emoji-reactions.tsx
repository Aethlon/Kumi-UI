import * as React from "react"
import { Smiley } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { MessageReactions } from "../message-reactions/message-reactions"
import { emojiReactionsVariants, type EmojiReactionsVariantProps } from "./emoji-reactions.variants"
import type { EmojiReaction, EmojiReactionsProps } from "./emoji-reactions.types"

const KNOWN_LABELS: Record<string, string> = {
  "\u{1F44D}": "thumbs up",
  "\u2764\uFE0F": "heart",
  "\u{1F602}": "joy",
  "\u{1F389}": "celebrate",
  "\u{1F448}": "eyes",
  "\u{1F64F}": "pray",
  "\u{1F525}": "fire",
  "\u2705": "check",
}

const DEFAULT_EMOJIS = Object.keys(KNOWN_LABELS)

function EmojiReactions({
  reactions,
  defaultReactions,
  onChange,
  emojis = DEFAULT_EMOJIS,
  label = "Message reactions",
  disabled = false,
  className,
  variant,
  size = "md",
  ...props
}: EmojiReactionsProps & EmojiReactionsVariantProps) {
  const [internal, setInternal] = React.useState<EmojiReaction[]>(() => defaultReactions ?? [])
  const [pickerOpen, setPickerOpen] = React.useState(false)
  const current = reactions ?? internal

  function update(next: EmojiReaction[]) {
    if (reactions === undefined) setInternal(next)
    onChange?.(next)
  }

  function toggleEmoji(emoji: string, labelText: string, nextActive: boolean) {
    const existing = current.find((entry) => entry.emoji === emoji)
    if (existing) {
      const next = current
        .map((entry) =>
          entry.id === existing.id
            ? { ...entry, active: nextActive, count: Math.max(0, entry.count + (nextActive ? 1 : -1)) }
            : entry
        )
        .filter((entry) => entry.count > 0)
      update(next)
    } else if (nextActive) {
      update([...current, { id: emoji, emoji, label: labelText, count: 1, active: true }])
    }
  }

  function pick(emoji: string) {
    const labelText = KNOWN_LABELS[emoji] ?? "emoji"
    const existing = current.find((entry) => entry.emoji === emoji)
    toggleEmoji(emoji, labelText, existing ? !existing.active : true)
    setPickerOpen(false)
  }

  return (
    <div
      data-slot="emoji-reactions"
      className={cn(emojiReactionsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {current.length > 0 ? (
          <MessageReactions
            reactions={current}
            label={label}
            disabled={disabled}
            size={size}
            onToggle={(reaction, nextActive) => toggleEmoji(String(reaction.emoji), reaction.label, nextActive)}
          />
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Add reaction"
          aria-haspopup="menu"
          aria-expanded={pickerOpen}
          disabled={disabled}
          onClick={() => setPickerOpen((value) => !value)}
          className="h-7 shrink-0 text-muted-foreground hover:text-foreground"
        >
          <Smiley size={15} weight="light" aria-hidden />
          <span className="hidden sm:inline">React</span>
        </Button>
      </div>
      {pickerOpen ? (
        <div
          role="menu"
          aria-label="Choose a reaction"
          data-emoji-picker
          className="flex w-fit max-w-full flex-wrap gap-1 rounded-lg border border-border/35 bg-card p-1.5 shadow-[var(--shadow-surface)]"
        >
          {emojis.map((emoji) => {
            const labelText = KNOWN_LABELS[emoji] ?? "emoji"
            const existing = current.find((entry) => entry.emoji === emoji)
            return (
              <button
                key={emoji}
                type="button"
                role="menuitem"
                aria-label={`React with ${labelText}`}
                aria-pressed={existing?.active ?? false}
                onClick={() => pick(emoji)}
                className="inline-flex size-9 items-center justify-center rounded-lg text-lg leading-none transition-[background-color,scale] duration-150 ease-[var(--ease-snappy)] outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95"
              >
                <span aria-hidden>{emoji}</span>
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { EmojiReactions }
