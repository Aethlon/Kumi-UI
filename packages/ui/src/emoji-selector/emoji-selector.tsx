import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { emojiSelectorVariants, type EmojiSelectorVariantProps } from "./emoji-selector.variants"
import type { EmojiOption, EmojiSelectorProps } from "./emoji-selector.types"

const DEFAULT_EMOJIS: EmojiOption[] = [
  { value: "😀", label: "Grinning face", keywords: "happy smile grin" },
  { value: "😂", label: "Face with tears of joy", keywords: "laugh cry joy" },
  { value: "🥰", label: "Smiling face with hearts", keywords: "love adore" },
  { value: "😎", label: "Smiling face with sunglasses", keywords: "cool shades" },
  { value: "🤔", label: "Thinking face", keywords: "think hmm consider" },
  { value: "😴", label: "Sleeping face", keywords: "sleep tired zzz" },
  { value: "🚀", label: "Rocket", keywords: "launch ship space" },
  { value: "🔥", label: "Fire", keywords: "hot flame lit" },
  { value: "✨", label: "Sparkles", keywords: "shine magic new" },
  { value: "🎉", label: "Party popper", keywords: "celebrate confetti" },
  { value: "❤️", label: "Red heart", keywords: "love heart red" },
  { value: "👍", label: "Thumbs up", keywords: "yes approve like" },
  { value: "👎", label: "Thumbs down", keywords: "no dislike" },
  { value: "🙏", label: "Folded hands", keywords: "please thanks pray" },
  { value: "💡", label: "Light bulb", keywords: "idea light" },
  { value: "✅", label: "Check mark button", keywords: "done ok check" },
  { value: "⚠️", label: "Warning", keywords: "alert caution warn" },
  { value: "🐛", label: "Bug", keywords: "insect defect bug" },
  { value: "🌙", label: "Crescent moon", keywords: "night moon sleep" },
  { value: "☀️", label: "Sun", keywords: "sunny weather day" },
  { value: "🌈", label: "Rainbow", keywords: "color rainbow sky" },
  { value: "⭐", label: "Star", keywords: "favorite star rating" },
  { value: "🏆", label: "Trophy", keywords: "win trophy award" },
  { value: "📌", label: "Pushpin", keywords: "pin note" },
  { value: "🔖", label: "Bookmark", keywords: "save bookmark" },
  { value: "💬", label: "Speech balloon", keywords: "chat comment talk" },
  { value: "📅", label: "Calendar", keywords: "date schedule calendar" },
  { value: "⏰", label: "Alarm clock", keywords: "time alarm clock" },
  { value: "🎯", label: "Bullseye", keywords: "target goal aim" },
  { value: "🧠", label: "Brain", keywords: "brain smart mind" },
  { value: "🤖", label: "Robot", keywords: "bot robot ai" },
  { value: "👀", label: "Eyes", keywords: "look eyes see" },
]

function EmojiSelector({
  label = "Emoji",
  emojis = DEFAULT_EMOJIS,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: EmojiSelectorProps & EmojiSelectorVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const searchId = `${groupId}-search`
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal
  const [query, setQuery] = React.useState("")
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const q = query.trim().toLowerCase()
  const visible = q
    ? emojis.filter((e) => `${e.label} ${e.keywords ?? ""} ${e.value}`.toLowerCase().includes(q))
    : emojis
  const selected = emojis.find((e) => e.value === current)

  function select(next: string, focusIndex?: number) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    if (focusIndex !== undefined) btnRefs.current[focusIndex]?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (visible.length === 0) return
    const idx = Math.max(0, visible.findIndex((e) => e.value === current))
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(visible.length - 1, idx + 1)
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = visible.length - 1
    else return
    event.preventDefault()
    select(visible[next].value, next)
  }

  return (
    <div data-slot="emoji-selector" className={cn(emojiSelectorVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span key={selected?.value ?? "none"} className="s02-pop-in inline-block">
            {selected ? `${selected.value} ${selected.label}` : "None selected"}
          </span>
        </span>
      </div>
      <Input
        id={searchId}
        type="search"
        value={query}
        disabled={disabled}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search emoji…"
        aria-label={`Search ${label.toLowerCase()}`}
        className="min-h-11 w-full touch-manipulation"
      />
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        onKeyDown={handleKeyDown}
        className="grid max-h-48 grid-cols-5 gap-1 overflow-y-auto overscroll-contain pr-0.5 min-[420px]:grid-cols-6 sm:grid-cols-8"
      >
        {visible.map((emoji, i) => {
          const active = emoji.value === current
          return (
            <button
              key={emoji.value}
              ref={(el) => { btnRefs.current[i] = el }}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={emoji.label}
              title={emoji.label}
              tabIndex={active || (current === "" && i === 0) ? 0 : -1}
              disabled={disabled}
              onClick={() => select(emoji.value)}
              className={cn(
                "inline-flex size-11 min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-lg text-xl outline-none transition-[background-color,color,transform,box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50",
                active ? "bg-accent shadow-[inset_0_0_0_1px_var(--brand)]" : "hover:bg-muted/60 focus-visible:bg-muted/60",
              )}
            >
              <span aria-hidden>{emoji.value}</span>
            </button>
          )
        })}
        {visible.length === 0 ? (
          <p className="s02-pop-in col-span-full py-3 text-center text-xs font-normal text-muted-foreground">No emoji matches “{query}”.</p>
        ) : null}
      </div>
    </div>
  )
}

export { EmojiSelector, DEFAULT_EMOJIS as DEFAULT_EMOJI_OPTIONS }
