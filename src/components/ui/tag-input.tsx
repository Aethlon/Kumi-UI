import * as React from "react"

import { Chip } from "@/components/ui/chip"
import { cn } from "@/lib/utils"

function TagInput({
  tags,
  defaultTags = [],
  onTagsChange,
  placeholder = "Add a tag…",
  className,
}: {
  tags?: string[]
  defaultTags?: string[]
  onTagsChange?: (tags: string[]) => void
  placeholder?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState<string[]>(defaultTags)
  const [draft, setDraft] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const current = tags ?? internal

  function commit() {
    apply([...current, ...draft.split(",").map((t) => t.trim()).filter(Boolean)])
    setDraft("")
  }

  function apply(next: string[]) {
    const deduped = Array.from(new Set(next))
    if (tags === undefined) setInternal(deduped)
    onTagsChange?.(deduped)
  }

  return (
    <div
      data-slot="tag-input"
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-9 w-full max-w-sm flex-wrap items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-1.5 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 focus-within:bg-muted focus-within:ring-2 focus-within:ring-ring/50",
        className,
      )}
    >
      {current.map((tag) => (
        <Chip
          key={tag}
          variant="secondary"
          onRemove={() => apply(current.filter((t) => t !== tag))}
          removeLabel={`Remove ${tag}`}
        >
          {tag}
        </Chip>
      ))}
      <input
        ref={inputRef}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault()
            commit()
          } else if (event.key === "Backspace" && draft === "" && current.length > 0) {
            apply(current.slice(0, -1))
          }
        }}
        placeholder={current.length === 0 ? placeholder : ""}
        aria-label="New tag"
        className="h-6 min-w-24 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/60"
      />
    </div>
  )
}

export { TagInput }
