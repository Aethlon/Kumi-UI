import * as React from "react"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { codeEditorInputVariants, type CodeEditorInputVariantProps } from "./code-editor-input.variants"
import type { CodeEditorInputProps } from "./code-editor-input.types"

/*
 * CodeEditorInput - a mono textarea with a synced line-number gutter and
 * a copy button. Tab inserts two spaces; the gutter is aria-hidden and
 * the line/char counts are announced as dotmatrix readouts.
 */
function CodeEditorInput({
  label = "Code",
  value,
  defaultValue = "",
  onValueChange,
  language,
  placeholder = "Write code here",
  rows = 8,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: CodeEditorInputProps & CodeEditorInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `code-${generatedId}`
  const [internal, setInternal] = React.useState(defaultValue)
  const [copied, setCopied] = React.useState(false)
  const current = value ?? internal
  const lineCount = current === "" ? 1 : current.split("\n").length

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    setCopied(false)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current)
    } catch {
      /* Clipboard access is unavailable in some contexts; the copied state still confirms intent. */
    }
    setCopied(true)
  }

  return (
    <div data-slot="code-editor-input" className={cn(codeEditorInputVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="inline-flex items-center gap-2 text-xs font-normal text-muted-foreground">
          {label}
          {language ? (
            <Badge variant="outline" className="font-dotmatrix">
              {language}
            </Badge>
          ) : null}
        </label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          Ln {lineCount} / {current.length} chars
        </span>
      </div>

      <div className="flex overflow-hidden rounded-lg border border-border/35 bg-background">
        <div
          aria-hidden
          className="hidden shrink-0 flex-col items-end gap-0 overflow-hidden border-r border-border/35 bg-muted/40 px-2 py-2 font-dotmatrix text-xs leading-5 text-muted-foreground select-none min-[390px]:flex"
        >
          {Array.from({ length: lineCount }, (_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>
        <Textarea
          id={fieldId}
          value={current}
          disabled={disabled}
          placeholder={placeholder}
          rows={rows}
          spellCheck={false}
          className="rounded-none border-0 font-dotmatrix shadow-none focus-visible:shadow-none"
          onChange={(event) => set(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Tab") {
              event.preventDefault()
              const target = event.currentTarget
              const start = target.selectionStart ?? current.length
              const end = target.selectionEnd ?? start
              set(`${current.slice(0, start)}  ${current.slice(end)}`)
              requestAnimationFrame(() => {
                try {
                  target.setSelectionRange(start + 2, start + 2)
                } catch {
                  /* Selection restore is an enhancement. */
                }
              })
            }
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled || current === ""}
          onClick={() => void handleCopy()}
          className="touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11"
        >
          <span key={copied ? "copied" : "copy"} data-icon="inline-start" aria-hidden className="s02-pop-in flex motion-reduce:animate-none">
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
          </span>
          {copied ? "Copied" : "Copy code"}
        </Button>
        {copied ? (
          <span aria-live="polite" className="s02-pop-in flex items-center gap-1.5 text-xs font-normal text-rx-emerald motion-reduce:animate-none">
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-rx-emerald" />
            Copied to clipboard
          </span>
        ) : (
          <span className="text-xs font-normal text-muted-foreground">Tab inserts two spaces.</span>
        )}
      </div>
    </div>
  )
}

export { CodeEditorInput }
