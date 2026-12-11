import * as React from "react"
import { SearchIcon as MagnifyingGlass, SmileyIcon as Smiley } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { emojiComposerVariants, type EmojiComposerVariantProps } from "./emoji-composer.variants"
import type { EmojiComposerEmoji, EmojiComposerProps } from "./emoji-composer.types"

const DEFAULT_EMOJIS: EmojiComposerEmoji[] = [
  { char: "😀", name: "grinning face", keywords: ["happy", "smile"] },
  { char: "😂", name: "joy tears", keywords: ["laugh", "cry"] },
  { char: "🙂", name: "slight smile", keywords: ["ok"] },
  { char: "😍", name: "heart eyes", keywords: ["love"] },
  { char: "🤔", name: "thinking", keywords: ["hmm"] },
  { char: "👍", name: "thumbs up", keywords: ["yes", "approve"] },
  { char: "👏", name: "clap", keywords: ["bravo"] },
  { char: "🔥", name: "fire", keywords: ["hot", "lit"] },
  { char: "🎉", name: "party popper", keywords: ["celebrate"] },
  { char: "🚀", name: "rocket", keywords: ["ship", "launch"] },
  { char: "✅", name: "check mark", keywords: ["done", "pass"] },
  { char: "⚠️", name: "warning", keywords: ["alert", "caution"] },
  { char: "❤️", name: "red heart", keywords: ["love"] },
  { char: "✨", name: "sparkles", keywords: ["new", "shine"] },
  { char: "👋", name: "wave", keywords: ["hello", "hi"] },
  { char: "🙏", name: "folded hands", keywords: ["thanks", "please"] },
]

/*
 * EmojiComposer — searchable emoji grid above a controlled draft. Picking an
 * emoji appends it (with a separating space when needed) to the draft text.
 */
function EmojiComposer({
  label = "Emoji",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, picked emoji appear here…",
  emojis = DEFAULT_EMOJIS,
  onEmojiSelect,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: EmojiComposerProps & EmojiComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `emoji-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const searchId = `${fieldId}-search`
  const [internal, setInternal] = React.useState(defaultValue)
  const [query, setQuery] = React.useState("")
  const [lastPicked, setLastPicked] = React.useState<EmojiComposerEmoji | null>(null)
  const current = value ?? internal

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q === "") return emojis
    return emojis.filter(
      (emoji) =>
        emoji.name.toLowerCase().includes(q) ||
        emoji.char.includes(q) ||
        (emoji.keywords ?? []).some((keyword) => keyword.toLowerCase().includes(q)),
    )
  }, [emojis, query])

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(emoji: EmojiComposerEmoji) {
    const separator = current === "" || current.endsWith(" ") || current.endsWith("\n") ? "" : " "
    setText(`${current}${separator}${emoji.char} `)
    setLastPicked(emoji)
    onEmojiSelect?.(emoji)
  }

  return (
    <div data-slot="emoji-composer" className={cn(emojiComposerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={textId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Search, then pick an emoji to insert it.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
          {visible.length} emoji
        </Badge>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={searchId} className="text-xs font-normal text-muted-foreground">
          Search emoji
        </label>
        <div className="relative">
          <MagnifyingGlass
            weight="light"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={searchId}
            value={query}
            disabled={disabled}
            placeholder="Search by name or keyword…"
            className="pl-9"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="s02-reveal rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm font-normal text-muted-foreground">
          No emoji match “{query}”.
        </p>
      ) : (
        <div
          className="grid max-h-64 grid-cols-6 gap-1.5 overflow-y-auto overscroll-contain pr-0.5 sm:grid-cols-8"
          role="group"
          aria-label="Emoji"
        >
          {visible.map((emoji) => (
            <button
              key={`${emoji.char}-${emoji.name}`}
              type="button"
              disabled={disabled}
              aria-label={`${emoji.name} emoji`}
              title={emoji.name}
              onClick={() => pick(emoji)}
              className="flex aspect-square min-h-11 items-center justify-center rounded-lg border border-border/35 bg-muted/40 text-xl transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
            >
              <span aria-hidden="true">{emoji.char}</span>
            </button>
          ))}
        </div>
      )}

      <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <Smiley weight="light" aria-hidden="true" className="size-3.5" />
        <span key={lastPicked?.name ?? "none"} className="s02-reveal inline-block">
          {lastPicked ? `last: ${lastPicked.name}` : "none picked yet"}
        </span>
      </p>

      <label htmlFor={textId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={textId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  )
}

export { EmojiComposer }
