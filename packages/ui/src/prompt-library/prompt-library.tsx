import * as React from "react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { cn } from "@kumi/utils"

interface PromptTemplate {
  id: string
  title: string
  template: string
}

const VARIABLE_PATTERN = /\{\{\s*([^{}]+?)\s*\}\}/g

function parseVariables(template: string): string[] {
  const names: string[] = []
  for (const match of template.matchAll(VARIABLE_PATTERN)) {
    const name = match[1].trim()
    if (name && !names.includes(name)) names.push(name)
  }
  return names
}

function assemble(template: string, values: Record<string, string>): string {
  return template.replace(VARIABLE_PATTERN, (_match, rawName: string) => {
    const name = rawName.trim()
    const value = values[name] ?? ""
    return value.trim() ? value : `{{${name}}}`
  })
}

function PromptLibrary({
  templates,
  defaultTemplateId,
  onUse,
  className,
}: {
  templates: PromptTemplate[]
  defaultTemplateId?: string
  onUse?: (text: string) => void
  className?: string
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [selectedId, setSelectedId] = React.useState(
    defaultTemplateId ?? templates[0]?.id ?? "",
  )
  const [valuesByTemplate, setValuesByTemplate] = React.useState<
    Record<string, Record<string, string>>
  >({})

  const selected =
    templates.find((template) => template.id === selectedId) ?? templates[0]
  const values = selected ? (valuesByTemplate[selected.id] ?? {}) : {}
  const variables = selected ? parseVariables(selected.template) : []
  const assembled = selected ? assemble(selected.template, values) : ""
  const filledCount = variables.filter(
    (name) => (values[name] ?? "").trim().length > 0,
  ).length
  const canUse = selected !== undefined && filledCount === variables.length

  function setValue(name: string, value: string) {
    if (!selected) return
    setValuesByTemplate((current) => ({
      ...current,
      [selected.id]: { ...(current[selected.id] ?? {}), [name]: value },
    }))
  }

  return (
    <div
      data-slot="prompt-library"
      className={cn(
        "grid gap-4 rounded-2xl bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)] sm:grid-cols-[13rem_minmax(0,1fr)]",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="px-1 pb-2 text-micro">Templates</p>
        <div
          key={templates.length}
          className="s02-list-in flex gap-1 overflow-x-auto overscroll-contain pb-1 sm:flex-col sm:overflow-visible sm:pb-0"
          aria-label="Prompt templates"
        >
          {templates.map((template) => {
            const active = selected?.id === template.id
            return (
              <button
                key={template.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(template.id)}
                className={cn(
                  "flex min-h-11 min-w-36 shrink-0 flex-col gap-0.5 rounded-lg px-2.5 py-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-w-0",
                  active
                    ? "bg-muted text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                <span className="w-full truncate text-sm font-normal">
                  {template.title}
                </span>
                <span className="w-full truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {template.template.replace(/\s+/g, " ").trim()}
                </span>
              </button>
            )
          })}
          {templates.length === 0 ? (
            <p className="px-2.5 py-2 text-sm font-normal text-muted-foreground">
              No templates available.
            </p>
          ) : null}
        </div>
      </div>

      <div key={selected?.id ?? "none"} className="s02-pop-in flex min-w-0 flex-col gap-3">
        {selected ? (
          <>
            <div className="flex items-baseline justify-between gap-3">
              <p className="min-w-0 truncate text-sm font-normal text-foreground">
                {selected.title}
              </p>
              <span
                key={`${filledCount}-${variables.length}`}
                aria-live="polite"
                className="s02-pop-in shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
              >
                {filledCount}/{variables.length} FILLED
              </span>
            </div>
            <div aria-hidden data-slot="prompt-library-progress" className="h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  canUse ? "bg-rx-emerald" : "bg-brand"
                )}
                style={{ width: `${variables.length === 0 ? 100 : (filledCount / variables.length) * 100}%` }}
              />
            </div>

            {variables.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {variables.map((name, index) => {
                  const inputId = `${uid}-${selected.id}-${index}`
                  return (
                    <div key={name} className="grid min-w-0 gap-1.5">
                      <Label htmlFor={inputId}>{name}</Label>
                      <Input
                        id={inputId}
                        value={values[name] ?? ""}
                        onChange={(event) => setValue(name, event.target.value)}
                        placeholder={`{{${name}}}`}
                        aria-label={name}
                      />
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm font-normal text-muted-foreground">
                No variables — ready to use as-is.
              </p>
            )}

            <div className="grid gap-1.5">
              <span className="text-micro">Preview</span>
              <p className="min-h-16 rounded-lg bg-muted/40 px-3 py-2.5 font-dotmatrix text-xs leading-relaxed break-words whitespace-pre-wrap text-foreground">
                {assembled}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span role="status" className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    canUse ? "bg-rx-emerald" : "bg-rx-amber"
                  )}
                />
                <span key={canUse ? "ready" : "fill"} className="s02-pop-in">
                  {canUse ? "READY" : `${variables.length - filledCount} TO FILL`}
                </span>
              </span>
              <Button
                className="ml-auto min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
                disabled={!canUse}
                onClick={() => onUse?.(assembled)}
              >
                Use prompt
              </Button>
            </div>
          </>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">
            Select a template to fill in its variables.
          </p>
        )}
      </div>
    </div>
  )
}

export { PromptLibrary }
export type { PromptTemplate }
