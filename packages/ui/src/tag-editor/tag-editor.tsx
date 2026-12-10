import * as React from "react"
import { Plus, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { tagEditorVariants, type TagEditorVariantProps } from "./tag-editor.variants"
import type { TagEditorProps } from "./tag-editor.types"

/*
 * TagEditor - a controlled list of tag chips. Type and press Enter (or
 * comma) to add, Backspace on an empty draft removes the last tag, and
 * each chip carries its own remove button. Duplicates are ignored.
 */
function TagEditor({
  label = "Tags",
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Add a tag and press Enter",
  suggestions = [],
  maxTags,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: TagEditorProps & TagEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `tags-${generatedId}`
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [draft, setDraft] = React.useState("")
  const tags = value ?? internal
  const atMax = maxTags !== undefined && tags.length >= maxTags

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function add(raw: string) {
    const parts = raw.split(",").map((part) => part.trim()).filter(Boolean)
    if (parts.length === 0) return
    const next = [...tags]
    for (const part of parts) {
      if (maxTags !== undefined && next.length >= maxTags) break
      if (next.some((tag) => tag.toLowerCase() === part.toLowerCase())) continue
      next.push(part)
    }
    if (next.length !== tags.length) commit(next)
    setDraft("")
  }

  function remove(tag: string) {
    commit(tags.filter((item) => item !== tag))
  }

  return (
    <div data-slot="tag-editor" className={cn(tagEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {tags.length}
          {maxTags !== undefined ? ` / ${maxTags}` : ""} {tags.length === 1 ? "tag" : "tags"}
        </span>
      </div>

      {tags.length > 0 ? (
        <ul className="flex flex-wrap items-center gap-1.5" aria-label="Current tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="h-6 gap-1 pr-1 pl-2">
                <span className="font-normal">{tag}</span>
                <button
                  type="button"
                  aria-label={`Remove tag ${tag}`}
                  disabled={disabled}
                  onClick={() => remove(tag)}
                  className="inline-flex size-4 items-center justify-center rounded-sm outline-none transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
                >
                  <X size={16} weight="light" aria-hidden />
                </button>
              </Badge>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No tags yet.</p>
      )}

      <div className="flex items-center gap-2">
        <Input
          id={fieldId}
          value={draft}
          disabled={disabled || atMax}
          placeholder={atMax ? "Tag limit reached" : placeholder}
          aria-describedby={atMax ? `${fieldId}-hint` : undefined}
          onChange={(event) => {
            const next = event.target.value
            if (next.endsWith(",")) {
              add(next)
            } else {
              setDraft(next)
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              add(draft)
            } else if (event.key === "Backspace" && draft === "" && tags.length > 0) {
              event.preventDefault()
              remove(tags[tags.length - 1])
            }
          }}
        />
        <Button type="button" variant="secondary" size="sm" disabled={disabled || atMax || draft.trim() === ""} onClick={() => add(draft)}>
          <Plus data-icon="inline-start" aria-hidden />
          Add tag
        </Button>
      </div>
      {atMax ? (
        <p id={`${fieldId}-hint`} className="text-xs font-normal text-muted-foreground">
          Maximum of {maxTags} tags reached.
        </p>
      ) : null}

      {suggestions.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-normal text-muted-foreground">Suggested</span>
          {suggestions.map((suggestion) => {
            const taken = tags.some((tag) => tag.toLowerCase() === suggestion.toLowerCase())
            return (
              <Button
                key={suggestion}
                type="button"
                variant="ghost"
                size="xs"
                disabled={disabled || taken || atMax}
                aria-label={`Add suggestion ${suggestion}`}
                onClick={() => add(suggestion)}
              >
                <Plus data-icon="inline-start" aria-hidden />
                {suggestion}
              </Button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { TagEditor }
