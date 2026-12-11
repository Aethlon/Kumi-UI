import * as React from "react"
import { AtIcon as At, HashIcon as Hash, LinkIcon as Link } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { linkComposerVariants, type LinkComposerVariantProps } from "./link-composer.variants"
import type { LinkComposerKind, LinkComposerProps } from "./link-composer.types"

const KIND_PREFIX: Record<LinkComposerKind, string> = {
  web: "https://",
  email: "mailto:",
  anchor: "#",
}

/*
 * LinkComposer — link text + URL fields with a kind shortcut (web / email /
 * anchor). "Insert link" appends Markdown `[text](url)` to the draft and
 * reports an inline error when the URL is empty.
 */
function LinkComposer({
  label = "Link",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, inserted links appear here…",
  defaultLinkText = "",
  defaultUrl = "",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: LinkComposerProps & LinkComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `link-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const linkTextId = `${fieldId}-link-text`
  const urlId = `${fieldId}-url`
  const [internal, setInternal] = React.useState(defaultValue)
  const [linkText, setLinkText] = React.useState(defaultLinkText)
  const [url, setUrl] = React.useState(defaultUrl)
  const [kind, setKind] = React.useState<LinkComposerKind>("web")
  const [error, setError] = React.useState("")
  const current = value ?? internal

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function applyKind(nextKind: LinkComposerKind) {
    setKind(nextKind)
    setError("")
    setUrl((prev) => {
      const prefix = KIND_PREFIX[nextKind]
      const stripped = prev
        .replace(/^https?:\/\//, "")
        .replace(/^mailto:/, "")
        .replace(/^#/, "")
      return stripped === "" ? prefix : `${prefix}${stripped}`
    })
  }

  function insertLink() {
    const trimmedUrl = url.trim()
    if (trimmedUrl === "") {
      setError("Enter a URL before inserting.")
      return
    }
    setError("")
    const text = linkText.trim() || trimmedUrl
    const markdown = `[${text.replaceAll("[", "\\[").replaceAll("]", "\\]")}](${trimmedUrl.replaceAll(")", "%29")})`
    const separator = current.trim() === "" ? "" : current.endsWith("\n") || current.endsWith(" ") ? "" : " "
    setText(`${current}${separator}${markdown} `)
  }

  const kindButtons: Array<{ kind: LinkComposerKind; label: string; icon: React.ReactNode }> = [
    { kind: "web", label: "Web", icon: <Link weight="light" data-icon="inline-start" /> },
    { kind: "email", label: "Email", icon: <At weight="light" data-icon="inline-start" /> },
    { kind: "anchor", label: "Anchor", icon: <Hash weight="light" data-icon="inline-start" /> },
  ]

  return (
    <div
      data-slot="link-composer"
      data-error={error ? "true" : undefined}
      data-preview={url.trim() === "" ? "empty" : "url"}
      className={cn(linkComposerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="min-w-0">
        <label htmlFor={textId} className="text-sm font-normal text-foreground">
          {label}
        </label>
        <p className="text-xs font-normal text-muted-foreground">Add link text and a URL, then insert it into the draft.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Link kind">
        {kindButtons.map((button) => (
          <Button
            key={button.kind}
            type="button"
            size="sm"
            variant={kind === button.kind ? "default" : "outline"}
            disabled={disabled}
            aria-pressed={kind === button.kind}
            onClick={() => applyKind(button.kind)}
            className="max-sm:min-h-11"
          >
            {button.icon}
            {button.label}
          </Button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <label htmlFor={linkTextId} className="text-xs font-normal text-muted-foreground">
            Link text
          </label>
          <Input
            id={linkTextId}
            value={linkText}
            disabled={disabled}
            placeholder="Kumi UI"
            className="max-sm:min-h-11"
            onChange={(event) => setLinkText(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={urlId} className="text-xs font-normal text-muted-foreground">
            URL
          </label>
          <Input
            id={urlId}
            value={url}
            disabled={disabled}
            inputMode="url"
            aria-invalid={error !== ""}
            aria-describedby={error ? `${urlId}-error` : undefined}
            className="max-sm:min-h-11"
            placeholder={
              kind === "email" ? "you@example.com" : kind === "anchor" ? "section-name" : "example.com/docs"
            }
            onChange={(event) => {
              setUrl(event.target.value)
              setError("")
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                insertLink()
              }
            }}
          />
          <div
            data-slot="link-composer-error"
            data-visible={error ? true : undefined}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              error
                ? "[grid-template-rows:1fr] opacity-100"
                : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <p
                id={`${urlId}-error`}
                role={error ? "alert" : undefined}
                className="pt-1 text-xs font-normal text-destructive"
              >
                {error}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="flex min-w-0 items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            url.trim() ? "bg-brand" : "bg-muted-foreground/40",
          )}
        />
        <span className="truncate">
          {url.trim() === ""
            ? "no url yet"
            : linkText.trim() === ""
              ? url.trim()
              : `[${linkText.trim()}](${url.trim()})`}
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

      <div className="flex justify-end">
        <Button type="button" size="sm" disabled={disabled} onClick={insertLink} className="max-sm:min-h-11">
          <Link weight="light" data-icon="inline-start" />
          Insert link
        </Button>
      </div>
    </div>
  )
}

export { LinkComposer }
