import * as React from "react"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Mention {
  id: string
  label: string
  detail?: string
}

function MentionInput({
  mentions,
  value,
  defaultValue = "",
  onValueChange,
  onMentionSelect,
  placeholder = "Reference with @…",
  className,
}: {
  mentions: Mention[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onMentionSelect?: (mention: Mention) => void
  placeholder?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal

  const atIndex = current.lastIndexOf("@")
  const afterAt = atIndex >= 0 ? current.slice(atIndex + 1) : null
  const query = afterAt !== null && !/\s/.test(afterAt) ? afterAt : null
  const open = query !== null && query.length > 0
  const visible = open
    ? mentions.filter((mention) =>
        mention.label.toLowerCase().includes(query.toLowerCase()),
      )
    : []

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function pick(mention: Mention) {
    const next = `${current.slice(0, atIndex)}@${mention.label} `
    set(next)
    onMentionSelect?.(mention)
  }

  return (
    <div data-slot="mention-input" className={cn("relative w-full max-w-sm", className)}>
      <Input
        value={current}
        onChange={(event) => set(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && open && visible[0]) {
            event.preventDefault()
            pick(visible[0])
          }
        }}
        placeholder={placeholder}
        aria-label="Message with mentions"
        aria-expanded={open}
      />
      {open && visible.length > 0 ? (
        <ul
          role="listbox"
          aria-label="Mentions"
          className="s02-menu-in absolute inset-x-0 top-full z-50 mt-1.5 max-h-48 overflow-y-auto rounded-lg bg-popover p-1 shadow-[var(--shadow-surface)]"
        >
          {visible.map((mention) => (
            <li key={mention.id}>
              <button
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => pick(mention)}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <span className="font-dotmatrix text-brand">@{mention.label}</span>
                {mention.detail ? (
                  <span className="truncate text-xs">{mention.detail}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export { MentionInput }
export type { Mention }
