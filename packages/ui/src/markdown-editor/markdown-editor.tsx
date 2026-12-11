import * as React from "react"
import { CodeIcon, LinkSimpleIcon as LinkSimple, ListIcon as ListBullets } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { markdownEditorVariants, type MarkdownEditorVariantProps } from "./markdown-editor.variants"
import type { MarkdownEditorProps } from "./markdown-editor.types"

/*
 * MarkdownEditor - a textarea with a simple insert-format toolbar. The
 * buttons wrap or prefix the current selection (or a placeholder word)
 * and restore focus to the textarea. No markdown dependency is pulled in.
 */
function MarkdownEditor({
  label = "Markdown",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Write in markdown...",
  rows = 8,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: MarkdownEditorProps & MarkdownEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `markdown-${generatedId}`
  const toolbarId = `${fieldId}-toolbar`
  const [internal, setInternal] = React.useState(defaultValue)
  const areaRef = React.useRef<HTMLTextAreaElement | null>(null)
  const current = value ?? internal

  const words = current.trim() === "" ? 0 : current.trim().split(/\s+/).length

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function apply(transform: (selected: string) => string, fallback: string) {
    if (disabled) return
    const area = areaRef.current
    const start = area?.selectionStart ?? current.length
    const end = area?.selectionEnd ?? start
    const selected = current.slice(start, end) || fallback
    const inserted = transform(selected)
    set(`${current.slice(0, start)}${inserted}${current.slice(end)}`)
    requestAnimationFrame(() => {
      area?.focus()
      try {
        area?.setSelectionRange(start + inserted.length, start + inserted.length)
      } catch {
        /* Selection restore is an enhancement. */
      }
    })
  }

  const wrap = (before: string, after: string, fallback: string) => apply((sel) => `${before}${sel}${after}`, fallback)
  const prefix = (mark: string, fallback: string) => apply((sel) => `${mark}${sel}`, fallback)

  return (
    <div data-slot="markdown-editor" className={cn(markdownEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", words > 0 ? "bg-brand" : "bg-muted-foreground")} />
          <span key={words} className="animate-[s02-fade-in_150ms_var(--ease-snappy)] motion-reduce:animate-none">
            {words} {words === 1 ? "word" : "words"} / {current.length} chars
          </span>
        </span>
      </div>

      <div id={toolbarId} role="toolbar" aria-label="Markdown formatting" className="flex flex-wrap items-center gap-1">
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Bold" onClick={() => wrap("**", "**", "bold text")}>
          B
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Italic" onClick={() => wrap("*", "*", "italic text")} className="italic pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]">
          I
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Heading 1" onClick={() => prefix("# ", "Heading")}>
          H1
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Heading 2" onClick={() => prefix("## ", "Heading")}>
          H2
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Bulleted list" onClick={() => prefix("- ", "List item")}>
          <ListBullets data-icon="inline-start" aria-hidden />
          List
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Blockquote" onClick={() => prefix("> ", "Quote")}>
          Quote
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Inline code" onClick={() => wrap("`", "`", "code")}>
          <CodeIcon data-icon="inline-start" aria-hidden />
          Code
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 sm:min-h-6 sm:min-w-6 active:scale-[0.98]" aria-label="Link" onClick={() => wrap("[", "](https://)", "link text")}>
          <LinkSimple data-icon="inline-start" aria-hidden />
          Link
        </Button>
      </div>

      <Textarea
        ref={areaRef}
        id={fieldId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        rows={rows}
        aria-describedby={`${toolbarId} ${fieldId}-hint`}
        onChange={(event) => set(event.target.value)}
      />
      <p id={`${fieldId}-hint`} className="text-xs font-normal text-muted-foreground">
        Select text, then use the toolbar to format it.
      </p>
    </div>
  )
}

export { MarkdownEditor }
