import * as React from "react"
import { CodeIcon, LinkSimpleIcon as LinkSimple, ListIcon as ListBullets } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { richTextEditorVariants, type RichTextEditorVariantProps } from "./rich-text-editor.variants"
import type { RichTextEditorProps } from "./rich-text-editor.types"

/*
 * RichTextEditor - a textarea with a small insert-format toolbar that
 * wraps the selection in semantic HTML tags (strong, em, u, code, links,
 * headings, lists). No editor dependency; the stored value stays text.
 */
function RichTextEditor({
  label = "Content",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Write content...",
  rows = 8,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: RichTextEditorProps & RichTextEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `rich-${generatedId}`
  const toolbarId = `${fieldId}-toolbar`
  const [internal, setInternal] = React.useState(defaultValue)
  const [activeFormat, setActiveFormat] = React.useState<string | null>(null)
  const areaRef = React.useRef<HTMLTextAreaElement | null>(null)
  const current = value ?? internal

  const words = current.trim() === "" ? 0 : current.trim().replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const toolbarButtonClass =
    "min-h-11 min-w-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9 sm:min-w-9"

  function formatButtonClass(format: string, extra?: string) {
    return cn(toolbarButtonClass, activeFormat === format && "bg-accent text-foreground", extra)
  }

  function apply(transform: (selected: string) => string, fallback: string, format?: string) {
    if (disabled) return
    if (format) setActiveFormat(format)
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

  const wrapTag = (tag: string, fallback: string, attrs = "") =>
    apply((sel) => `<${tag}${attrs}>${sel}</${tag}>`, fallback, tag)

  return (
    <div data-slot="rich-text-editor" data-word-count={words} data-last-format={activeFormat ?? undefined} className={cn(richTextEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {words} {words === 1 ? "word" : "words"} / {current.length} chars
        </span>
      </div>

      <div id={toolbarId} role="toolbar" aria-label="Rich text formatting" className="flex flex-wrap items-center gap-1">
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Bold" aria-pressed={activeFormat === "strong"} onClick={() => wrapTag("strong", "bold text")} className={formatButtonClass("strong")}>
          B
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Italic" aria-pressed={activeFormat === "em"} onClick={() => wrapTag("em", "italic text")} className={formatButtonClass("em", "italic")}>
          I
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Underline" aria-pressed={activeFormat === "u"} onClick={() => wrapTag("u", "underlined text")} className={formatButtonClass("u", "underline")}>
          U
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Heading" aria-pressed={activeFormat === "h2"} onClick={() => wrapTag("h2", "Heading")} className={formatButtonClass("h2")}>
          H2
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Paragraph" aria-pressed={activeFormat === "p"} onClick={() => wrapTag("p", "Paragraph text")} className={formatButtonClass("p")}>
          P
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Bulleted list" aria-pressed={activeFormat === "ul"} onClick={() => apply((sel) => `<ul><li>${sel}</li></ul>`, "List item", "ul")} className={formatButtonClass("ul")}>
          <ListBullets size={16} weight="light" data-icon="inline-start" aria-hidden />
          List
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Inline code" aria-pressed={activeFormat === "code"} onClick={() => wrapTag("code", "code")} className={formatButtonClass("code")}>
          <CodeIcon size={16} weight="light" data-icon="inline-start" aria-hidden />
          Code
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Link" aria-pressed={activeFormat === "a"} onClick={() => wrapTag("a", "link text", ' href="https://"')} className={formatButtonClass("a")}>
          <LinkSimple size={16} weight="light" data-icon="inline-start" aria-hidden />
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
        onChange={(event) => {
          setActiveFormat(null)
          set(event.target.value)
        }}
      />
      <p id={`${fieldId}-hint`} className="text-xs font-normal text-muted-foreground">
        Select text, then use the toolbar to wrap it in markup. The value stays plain text you can sanitize downstream.
      </p>
    </div>
  )
}

export { RichTextEditor }
