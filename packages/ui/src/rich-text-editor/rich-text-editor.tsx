import * as React from "react"
import { Code as CodeIcon, LinkSimple, ListBullets } from "@phosphor-icons/react"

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
  const areaRef = React.useRef<HTMLTextAreaElement | null>(null)
  const current = value ?? internal

  const words = current.trim() === "" ? 0 : current.trim().replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length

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

  const wrapTag = (tag: string, fallback: string, attrs = "") =>
    apply((sel) => `<${tag}${attrs}>${sel}</${tag}>`, fallback)

  return (
    <div data-slot="rich-text-editor" className={cn(richTextEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {words} {words === 1 ? "word" : "words"} / {current.length} chars
        </span>
      </div>

      <div id={toolbarId} role="toolbar" aria-label="Rich text formatting" className="flex flex-wrap items-center gap-1">
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Bold" onClick={() => wrapTag("strong", "bold text")}>
          B
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Italic" onClick={() => wrapTag("em", "italic text")} className="italic">
          I
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Underline" onClick={() => wrapTag("u", "underlined text")} className="underline">
          U
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Heading" onClick={() => wrapTag("h2", "Heading")}>
          H2
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Paragraph" onClick={() => wrapTag("p", "Paragraph text")}>
          P
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Bulleted list" onClick={() => apply((sel) => `<ul><li>${sel}</li></ul>`, "List item")}>
          <ListBullets data-icon="inline-start" aria-hidden />
          List
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Inline code" onClick={() => wrapTag("code", "code")}>
          <CodeIcon data-icon="inline-start" aria-hidden />
          Code
        </Button>
        <Button type="button" variant="ghost" size="xs" disabled={disabled} aria-label="Link" onClick={() => wrapTag("a", "link text", ' href="https://"')}>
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
        Select text, then use the toolbar to wrap it in markup. The value stays plain text you can sanitize downstream.
      </p>
    </div>
  )
}

export { RichTextEditor }
