import * as React from "react"
import {
  CheckIcon as Check,
  CodeIcon as Code,
  CopyIcon as Copy,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { snippetPickerVariants, type SnippetPickerVariantProps } from "./snippet-picker.variants"
import type { SnippetPickerProps } from "./snippet-picker.types"

const DEFAULT_SNIPPETS: NonNullable<SnippetPickerProps["snippets"]> = [
  {
    id: "fetch",
    title: "Fetch with typing",
    language: "ts",
    shortcut: "ff",
    content: "const res = await fetch(url)\nconst data = (await res.json()) as Item[]",
  },
  {
    id: "debounce",
    title: "Debounce helper",
    language: "ts",
    shortcut: "db",
    content: "function debounce<T extends (...a: never[]) => void>(fn: T, ms: number) {\n  let t: number | undefined\n  return (...args: Parameters<T>) => {\n    clearTimeout(t)\n    t = window.setTimeout(() => fn(...args), ms)\n  }\n}",
  },
  {
    id: "sql",
    title: "Paginated query",
    language: "sql",
    shortcut: "pg",
    content: "SELECT * FROM items\nWHERE archived_at IS NULL\nORDER BY id DESC\nLIMIT 20 OFFSET 0;",
  },
  {
    id: "curl",
    title: "cURL smoke test",
    language: "bash",
    shortcut: "ct",
    content: "curl -fsS https://example.com/health",
  },
]

/*
 * SnippetPicker — search snippets, select one (radiogroup), preview its
 * content, then Insert into the draft or Copy it to the clipboard.
 */
function SnippetPicker({
  label = "Snippets",
  value,
  defaultValue,
  onValueChange,
  draftValue,
  defaultDraftValue = "",
  onDraftValueChange,
  snippets = DEFAULT_SNIPPETS,
  onSnippetInsert,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: SnippetPickerProps & SnippetPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `snippet-picker-${generatedId}`
  const searchId = `${fieldId}-search`
  const draftId = `${fieldId}-draft`
  const [internalId, setInternalId] = React.useState(defaultValue ?? snippets[0]?.id ?? "")
  const [internalDraft, setInternalDraft] = React.useState(defaultDraftValue)
  const [query, setQuery] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const selectedId = value ?? internalId
  const draft = draftValue ?? internalDraft
  const selected = snippets.find((snippet) => snippet.id === selectedId) ?? null

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q === "") return snippets
    return snippets.filter(
      (snippet) =>
        snippet.title.toLowerCase().includes(q) ||
        (snippet.language ?? "").toLowerCase().includes(q) ||
        (snippet.shortcut ?? "").toLowerCase().includes(q) ||
        snippet.content.toLowerCase().includes(q),
    )
  }, [query, snippets])

  function select(snippetId: string) {
    if (value === undefined) setInternalId(snippetId)
    setCopied(false)
    onValueChange?.(snippetId)
  }

  function setDraft(next: string) {
    if (draftValue === undefined) setInternalDraft(next)
    onDraftValueChange?.(next)
  }

  function insert() {
    if (!selected) return
    const separator = draft === "" || draft.endsWith("\n") ? "" : "\n"
    setDraft(`${draft}${separator}${selected.content}\n`)
    onSnippetInsert?.(selected)
  }

  async function copy() {
    if (!selected) return
    try {
      await navigator.clipboard.writeText(selected.content)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div data-slot="snippet-picker" className={cn(snippetPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <span id={`${fieldId}-label`} className="text-sm font-normal text-foreground">
            {label}
          </span>
          <p className="text-xs font-normal text-muted-foreground">Search, select, preview — then insert or copy.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
          {selected ? (selected.shortcut ?? selected.title) : "none selected"}
        </Badge>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={searchId} className="text-xs font-normal text-muted-foreground">
          Search snippets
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
            placeholder="Search title, language, or shortcut…"
            className="pl-9 max-sm:min-h-11"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm font-normal text-muted-foreground">
          No snippets match “{query}”.
        </p>
      ) : (
        <div role="radiogroup" aria-labelledby={`${fieldId}-label`} className="flex flex-col gap-1.5">
          {visible.map((snippet) => {
            const isSelected = snippet.id === selectedId
            return (
              <button
                key={snippet.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={disabled}
                onClick={() => select(snippet.id)}
                className={cn(
                  "flex min-w-0 items-center gap-2 rounded-lg border border-border/35 bg-muted/40 px-2.5 py-2 text-left outline-none transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 max-sm:min-h-11",
                  isSelected && "border-brand bg-accent text-foreground",
                )}
              >
                <Code weight="light" aria-hidden="true" className="size-4 shrink-0 text-brand" />
                <span className="min-w-0 flex-1 truncate text-sm font-normal">{snippet.title}</span>
                {snippet.language ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">{snippet.language}</span>
                ) : null}
                {snippet.shortcut ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">/{snippet.shortcut}</span>
                ) : null}
                {isSelected ? (
                  <span key={selectedId} className="s02-check-pop flex shrink-0 motion-reduce:animate-none">
                    <Check weight="light" aria-label="selected" className="size-4" />
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}

      {selected ? (
        <div
          key={selected.id}
          className="s02-tooltip-in rounded-lg border border-border/35 bg-muted/40 p-3 motion-reduce:animate-none"
          aria-live="polite"
        >
          <p className="pb-1 font-dotmatrix text-xs text-muted-foreground">
            preview · {selected.language ?? "text"}
          </p>
          <pre className="max-h-40 overflow-y-auto overscroll-contain font-dotmatrix text-xs whitespace-pre-wrap text-foreground">
            {selected.content}
          </pre>
        </div>
      ) : null}

      <label htmlFor={draftId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={draftId}
        value={draft}
        disabled={disabled}
        placeholder="Inserted snippets appear here…"
        className="overscroll-contain"
        onChange={(event) => setDraft(event.target.value)}
      />

      <div className="flex flex-wrap items-center justify-end gap-2">
        <p className="mr-auto flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {copied ? (
            <>
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
              COPIED
            </>
          ) : selected ? (
            `${selected.content.length} chars`
          ) : (
            ""
          )}
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={disabled || !selected}
          onClick={copy}
          className="max-sm:min-h-11"
        >
          <span aria-hidden className="relative flex size-4 shrink-0 items-center justify-center">
            <Copy
              weight="light"
              className={cn(
                "transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                copied ? "scale-75 opacity-0" : "scale-100 opacity-100",
              )}
            />
            <Check
              weight="light"
              className={cn(
                "absolute inset-0 m-auto text-rx-emerald transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                copied ? "scale-100 opacity-100" : "scale-75 opacity-0",
              )}
            />
          </span>
          {copied ? "Copied" : "Copy"}
        </Button>
        <Button type="button" size="sm" disabled={disabled || !selected} onClick={insert} className="max-sm:min-h-11">
          Insert snippet
        </Button>
      </div>
    </div>
  )
}

export { SnippetPicker }
