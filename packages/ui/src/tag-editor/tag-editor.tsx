import * as React from "react"
import { PlusIcon as Plus, XIcon as X } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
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
 *
 * Micro-interactions: a duplicate or over-limit add shakes the surface
 * once (<=200ms, WAAPI, skipped under reduced motion); the tag count
 * pops when it changes; each tag chip arms a "Remove?" confirm on long
 * press (500ms hold with a progress bar) - never removing on the hold
 * itself. The visible x button removes directly, and a focused chip
 * arms with Shift+F10, confirms with Delete and cancels with Escape.
 */
function TagChip({
  tag,
  disabled,
  onRemove,
}: {
  tag: string
  disabled: boolean
  onRemove: () => void
}) {
  const [confirmRemove, setConfirmRemove] = React.useState(false)
  const confirmRef = React.useRef<HTMLButtonElement>(null)
  const longPress = useLongPress({
    disabled,
    onLongPress: () => setConfirmRemove(true),
  })

  React.useEffect(() => {
    if (confirmRemove) confirmRef.current?.focus()
  }, [confirmRemove])

  return (
    <li
      data-slot="tag-editor-chip"
      data-pressing={longPress.pressing || undefined}
      data-long-press-armed={confirmRemove || undefined}
      tabIndex={disabled ? undefined : 0}
      className="s02-pop-in touch-manipulation rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      style={{ animationDuration: "200ms" }}
      onPointerDown={longPress.handlers.onPointerDown}
      onPointerMove={longPress.handlers.onPointerMove}
      onPointerUp={longPress.handlers.onPointerUp}
      onPointerCancel={longPress.handlers.onPointerCancel}
      onPointerLeave={longPress.handlers.onPointerLeave}
      onClickCapture={(event) => {
        // Buttons inside the chip are deliberate presses, not the click
        // trailing a body long press.
        if ((event.target as HTMLElement).closest("button")) return
        longPress.handlers.onClickCapture(event)
      }}
      onKeyDown={(event) => {
        longPress.handlers.onKeyDown(event)
        if (!confirmRemove) return
        if (event.key === "Delete") {
          event.preventDefault()
          setConfirmRemove(false)
          onRemove()
        } else if (event.key === "Escape") {
          event.preventDefault()
          setConfirmRemove(false)
        }
      }}
    >
      <Badge variant="secondary" className="relative h-6 gap-1 pr-1 pl-2">
        <span className="font-normal">{tag}</span>
        {confirmRemove ? (
          <button
            ref={confirmRef}
            type="button"
            data-slot="tag-editor-confirm-remove"
            aria-label={`Confirm remove tag ${tag}`}
            disabled={disabled}
            onClick={onRemove}
            className="inline-flex min-h-6 touch-manipulation items-center justify-center rounded-sm bg-destructive/10 px-1 text-destructive outline-none transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Remove?
          </button>
        ) : null}
        <button
          type="button"
          aria-label={`Remove tag ${tag}`}
          disabled={disabled}
          onClick={onRemove}
          className="relative inline-flex size-5 touch-manipulation items-center justify-center rounded-sm outline-none transition-[background-color,transform] duration-[120ms] ease-[var(--ease-snappy)] after:absolute after:-inset-2 after:content-[''] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50"
        >
          <X size={16} weight="light" aria-hidden />
        </button>
        <span
          aria-hidden
          data-slot="tag-editor-hold-progress"
          className="pointer-events-none absolute inset-x-1 bottom-0 h-0.5 origin-left rounded-full bg-current"
          style={{
            transform: `scaleX(${longPress.pressing ? 1 : 0})`,
            transitionProperty: "transform",
            transitionDuration: `${longPress.pressing ? longPress.threshold : 120}ms`,
            transitionTimingFunction: "linear",
          }}
        />
      </Badge>
    </li>
  )
}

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
  const [shaking, setShaking] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const shakeTimer = React.useRef<number | null>(null)
  const tags = value ?? internal
  const atMax = maxTags !== undefined && tags.length >= maxTags

  React.useEffect(
    () => () => {
      if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    },
    [],
  )

  function triggerShake() {
    setShaking(true)
    if (shakeTimer.current !== null) window.clearTimeout(shakeTimer.current)
    shakeTimer.current = window.setTimeout(() => setShaking(false), 200)
    const el = rootRef.current
    if (
      el &&
      typeof el.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      try {
        el.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-3px)" },
            { transform: "translateX(3px)" },
            { transform: "translateX(-2px)" },
            { transform: "translateX(0)" },
          ],
          { duration: 200, iterations: 1 },
        )
      } catch {
        // Element.animate is unavailable in some test environments; the
        // data-shaking state above still carries the feedback contract.
      }
    }
  }

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function add(raw: string) {
    const parts = raw.split(",").map((part) => part.trim()).filter(Boolean)
    if (parts.length === 0) return
    const next = [...tags]
    let rejected = false
    for (const part of parts) {
      if (maxTags !== undefined && next.length >= maxTags) {
        rejected = true
        break
      }
      if (next.some((tag) => tag.toLowerCase() === part.toLowerCase())) {
        rejected = true
        continue
      }
      next.push(part)
    }
    if (next.length !== tags.length) {
      commit(next)
    } else if (rejected) {
      triggerShake()
    }
    setDraft("")
  }

  function remove(tag: string) {
    commit(tags.filter((item) => item !== tag))
  }

  return (
    <div
      ref={rootRef}
      data-slot="tag-editor"
      data-shaking={shaking || undefined}
      className={cn(tagEditorVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span
            key={tags.length}
            data-slot="tag-editor-count"
            data-count={tags.length}
            className="s02-pop-in inline-block tabular-nums"
            style={{ animationDuration: "250ms" }}
          >
            {tags.length}
          </span>
          {maxTags !== undefined ? ` / ${maxTags}` : ""} {tags.length === 1 ? "tag" : "tags"}
        </span>
      </div>

      {tags.length > 0 ? (
        <ul className="flex flex-wrap items-center gap-1.5" aria-label="Current tags">
          {tags.map((tag) => (
            <TagChip key={tag} tag={tag} disabled={disabled} onRemove={() => remove(tag)} />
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
        <Button type="button" variant="secondary" size="sm" className="min-h-11 touch-manipulation duration-[120ms] active:scale-[0.98] sm:min-h-9" disabled={disabled || atMax || draft.trim() === ""} onClick={() => add(draft)}>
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
                className="min-h-11 touch-manipulation duration-[120ms] active:scale-[0.98] sm:min-h-9"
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
