import * as React from "react"
import { SmileyIcon as Smiley } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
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
  onKeyDown,
  ...props
}: EmojiReactionsProps & EmojiReactionsVariantProps) {
  const [internal, setInternal] = React.useState<EmojiReaction[]>(() => defaultReactions ?? [])
  const [pickerOpen, setPickerOpen] = React.useState(false)
  // Presence: the picker stays mounted through its exit tween (data-closed)
  // and only unmounts once the menu-out duration has elapsed.
  const [pickerVisible, setPickerVisible] = React.useState(false)
  const pickerCloseTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const current = reactions ?? internal

  React.useEffect(() => {
    if (pickerOpen) {
      if (pickerCloseTimerRef.current) {
        clearTimeout(pickerCloseTimerRef.current)
        pickerCloseTimerRef.current = null
      }
      setPickerVisible(true)
      return
    }
    if (!pickerVisible) return
    pickerCloseTimerRef.current = setTimeout(() => setPickerVisible(false), 200)
    return () => {
      if (pickerCloseTimerRef.current) clearTimeout(pickerCloseTimerRef.current)
    }
  }, [pickerOpen, pickerVisible])

  React.useEffect(
    () => () => {
      if (pickerCloseTimerRef.current) clearTimeout(pickerCloseTimerRef.current)
    },
    [],
  )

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

  // Long-press shortcut: holding a reaction chip opens the picker instead
  // of toggling; the click after a committed hold is swallowed. Clicking
  // toggles (visible path), the Add reaction button opens the picker
  // (keyboard path, plus Shift+F10 on a focused chip). Escape cancels a
  // hold in progress and closes an open picker.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: () => setPickerOpen(true),
    disabled,
  })

  return (
    <div
      data-slot="emoji-reactions"
      className={cn(emojiReactionsVariants({ variant, size }), className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key === "Escape" && pickerOpen) setPickerOpen(false)
      }}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {current.length > 0 ? (
          <div
            data-slot="emoji-reactions-chips"
            data-pressing={pressing || undefined}
            className="relative"
            onPointerDown={handlers.onPointerDown}
            onPointerMove={handlers.onPointerMove}
            onPointerUp={handlers.onPointerUp}
            onPointerCancel={handlers.onPointerCancel}
            onPointerLeave={handlers.onPointerLeave}
            onKeyDown={handlers.onKeyDown}
            onClickCapture={handlers.onClickCapture}
          >
            <MessageReactions
              reactions={current}
              label={label}
              disabled={disabled}
              size={size}
              onToggle={(reaction, nextActive) => toggleEmoji(String(reaction.emoji), reaction.label, nextActive)}
            />
            <span
              aria-hidden
              data-slot="emoji-reactions-hold-progress"
              className="pointer-events-none absolute inset-x-0 -bottom-1 h-0.5 origin-left bg-brand/70"
              style={{
                transform: `scaleX(${pressing ? 1 : 0})`,
                transition: pressing
                  ? `transform ${threshold}ms linear`
                  : "transform 120ms var(--ease-snappy)",
              }}
            />
          </div>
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
          className="min-h-11 shrink-0 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] sm:min-h-7"
        >
          <Smiley size={15} weight="light" aria-hidden />
          <span className="hidden sm:inline">React</span>
        </Button>
      </div>
      {pickerOpen || pickerVisible ? (
        <div
          role="menu"
          aria-label="Choose a reaction"
          data-emoji-picker
          data-open={pickerOpen || undefined}
          data-closed={!pickerOpen || undefined}
          aria-hidden={!pickerOpen || undefined}
          inert={!pickerOpen}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation()
              setPickerOpen(false)
            }
          }}
          className="flex w-fit max-w-full origin-top-left flex-wrap gap-1 rounded-lg border border-border/35 bg-card p-1.5 shadow-[var(--shadow-surface)] data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none"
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
                className="inline-flex size-11 items-center justify-center rounded-lg text-lg leading-none transition-[background-color,transform] duration-[120ms] ease-[var(--ease-snappy)] outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:size-9"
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
