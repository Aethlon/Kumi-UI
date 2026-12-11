import * as React from "react"
import { Code as CodeIcon, Eye } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { htmlEditorVariants, type HtmlEditorVariantProps } from "./html-editor.variants"
import type { HtmlEditorProps, HtmlEditorView } from "./html-editor.types"

/*
 * HtmlEditor - edit HTML source in a mono textarea, or preview it in a
 * sandboxed iframe (sandbox with no permissions, so scripts in the
 * preview cannot run). The toggle is a code/preview button pair.
 */
function HtmlEditor({
  label = "HTML",
  value,
  defaultValue = "",
  onValueChange,
  view: viewProp,
  defaultView = "code",
  onViewChange,
  placeholder = "<p>Write HTML here</p>",
  rows = 8,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: HtmlEditorProps & HtmlEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `html-${generatedId}`
  const [internal, setInternal] = React.useState(defaultValue)
  const [internalView, setInternalView] = React.useState<HtmlEditorView>(defaultView)
  const current = value ?? internal
  const view = viewProp ?? internalView

  function set(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function setView(next: HtmlEditorView) {
    if (viewProp === undefined) setInternalView(next)
    onViewChange?.(next)
  }

  return (
    <div data-slot="html-editor" className={cn(htmlEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={fieldId} className="text-xs font-normal text-muted-foreground">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            {current.length} chars
          </span>
          <div role="group" aria-label="Editor view" className="flex items-center gap-1">
            <Button
              type="button"
              variant={view === "code" ? "secondary" : "ghost"}
              size="xs"
              aria-pressed={view === "code"}
              disabled={disabled}
              className="min-h-11 touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8"
              onClick={() => setView("code")}
            >
              <CodeIcon data-icon="inline-start" aria-hidden />
              Code
            </Button>
            <Button
              type="button"
              variant={view === "preview" ? "secondary" : "ghost"}
              size="xs"
              aria-pressed={view === "preview"}
              disabled={disabled}
              className="min-h-11 touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8"
              onClick={() => setView("preview")}
            >
              <Eye data-icon="inline-start" aria-hidden />
              Preview
            </Button>
          </div>
        </div>
      </div>

      <div
        key={view}
        data-slot="html-editor-pane"
        data-view={view}
        className="s02-dialog-in motion-reduce:animate-none"
      >
        {view === "code" ? (
          <Textarea
            id={fieldId}
            value={current}
            disabled={disabled}
            placeholder={placeholder}
            rows={rows}
            spellCheck={false}
            className="font-dotmatrix"
            onChange={(event) => set(event.target.value)}
          />
        ) : (
          <div className="grid gap-2">
            <iframe
              title={`${label} preview`}
              sandbox=""
              srcDoc={current}
              className="h-48 w-full rounded-lg border border-border/35 bg-background"
            />
            <p className="text-xs font-normal text-muted-foreground">
              Preview runs in a sandbox with scripts disabled. Switch back to Code to edit the source.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export { HtmlEditor }
