import * as React from "react"
import { Smiley } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

interface EmojiEntry {
  char: string
  name: string
}

const DEFAULT_EMOJIS: EmojiEntry[] = [
  { char: "😀", name: "grinning face" },
  { char: "😁", name: "beaming face" },
  { char: "😂", name: "joy" },
  { char: "🤣", name: "rolling on the floor laughing" },
  { char: "😊", name: "smiling face with smiling eyes" },
  { char: "😍", name: "heart eyes" },
  { char: "😘", name: "face blowing a kiss" },
  { char: "😎", name: "smiling face with sunglasses" },
  { char: "🤔", name: "thinking face" },
  { char: "😴", name: "sleepy face" },
  { char: "😢", name: "crying face" },
  { char: "😭", name: "loudly crying face" },
  { char: "😡", name: "angry face" },
  { char: "🥳", name: "partying face" },
  { char: "👍", name: "thumbs up" },
  { char: "👏", name: "clapping hands" },
  { char: "🙏", name: "folded hands" },
  { char: "🔥", name: "fire" },
  { char: "❤️", name: "red heart" },
  { char: "✨", name: "sparkles" },
  { char: "🎉", name: "party popper" },
  { char: "🚀", name: "rocket" },
  { char: "👀", name: "eyes" },
  { char: "💡", name: "light bulb" },
]

function EmojiPicker({
  emojis = DEFAULT_EMOJIS,
  onSelect,
  className,
}: {
  emojis?: EmojiEntry[]
  onSelect?: (char: string) => void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  const term = query.trim().toLowerCase()
  const visible = term
    ? emojis.filter(
        (emoji) =>
          emoji.name.toLowerCase().includes(term) || emoji.char.includes(term),
      )
    : emojis

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) setQuery("")
  }

  function pick(char: string) {
    onSelect?.(char)
    handleOpenChange(false)
  }

  return (
    <div data-slot="emoji-picker" className={cn("inline-flex", className)}>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          render={<Button variant="ghost" size="sm" aria-label="Emoji" />}
        >
          <Smiley weight="light" aria-hidden />
          Emoji
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search emoji…"
            aria-label="Search emoji"
          />
          {visible.length > 0 ? (
            <div
              className="grid grid-cols-6 gap-1"
              role="group"
              aria-label="Emoji"
            >
              {visible.map((emoji) => (
                <button
                  key={`${emoji.char}-${emoji.name}`}
                  type="button"
                  aria-label={emoji.name}
                  title={emoji.name}
                  onClick={() => pick(emoji.char)}
                  className="flex size-9 items-center justify-center rounded-lg text-lg outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span aria-hidden>{emoji.char}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="px-1 py-4 text-center text-sm font-normal text-muted-foreground">
              No emoji match.
            </p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { EmojiPicker, DEFAULT_EMOJIS }
export type { EmojiEntry }
