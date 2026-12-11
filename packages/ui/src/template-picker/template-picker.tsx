import * as React from "react"
import {
  CheckIcon as Check,
  FileTextIcon as FileText,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { templatePickerVariants, type TemplatePickerVariantProps } from "./template-picker.variants"
import type { TemplatePickerProps } from "./template-picker.types"

const DEFAULT_TEMPLATES: NonNullable<TemplatePickerProps["templates"]> = [
  {
    id: "release",
    title: "Release notes",
    description: "Shipped work, fixes, and upgrades",
    category: "Product",
    body: "## Release notes\n\n### Shipped\n- \n\n### Fixed\n- \n\n### Upgrade notes\n- ",
  },
  {
    id: "incident",
    title: "Incident update",
    description: "Status, impact, and next update time",
    category: "Ops",
    body: "Status: investigating\nImpact: \nNext update: ",
  },
  {
    id: "welcome",
    title: "Welcome message",
    description: "Greet a new teammate or customer",
    category: "People",
    body: "Welcome aboard! Here is everything you need for day one:\n1. \n2. \n3. ",
  },
  {
    id: "retro",
    title: "Retrospective",
    description: "Went well, to improve, actions",
    category: "People",
    body: "### Went well\n- \n\n### To improve\n- \n\n### Actions\n- [ ] ",
  },
]

/*
 * TemplatePicker — search templates, select one (radiogroup), preview its
 * body, then "Use template" hands the template to the caller.
 */
function TemplatePicker({
  label = "Templates",
  value,
  defaultValue,
  onValueChange,
  onTemplateSelect,
  templates = DEFAULT_TEMPLATES,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: TemplatePickerProps & TemplatePickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `template-picker-${generatedId}`
  const searchId = `${fieldId}-search`
  const [internal, setInternal] = React.useState(defaultValue ?? templates[0]?.id ?? "")
  const [query, setQuery] = React.useState("")
  const selectedId = value ?? internal
  const selected = templates.find((template) => template.id === selectedId) ?? null

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q === "") return templates
    return templates.filter(
      (template) =>
        template.title.toLowerCase().includes(q) ||
        (template.description ?? "").toLowerCase().includes(q) ||
        (template.category ?? "").toLowerCase().includes(q),
    )
  }, [query, templates])

  function select(templateId: string) {
    if (value === undefined) setInternal(templateId)
    onValueChange?.(templateId)
  }

  return (
    <div
      data-slot="template-picker"
      data-selected-id={selected?.id ?? undefined}
      className={cn(templatePickerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <span id={`${fieldId}-label`} className="text-sm font-normal text-foreground">
            {label}
          </span>
          <p className="text-xs font-normal text-muted-foreground">Search, select, preview — then use the template.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              selected ? "bg-brand" : "bg-muted-foreground/40",
            )}
          />
          <span key={selected?.id ?? "none"} className="inline-block truncate s02-pop-in">
            {selected ? selected.title : "none selected"}
          </span>
        </Badge>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={searchId} className="text-xs font-normal text-muted-foreground">
          Search templates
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
            placeholder="Search by title or category…"
            className="pl-9"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm font-normal text-muted-foreground s02-pop-in">
          No templates match “{query}”.
        </p>
      ) : (
        <div
          role="radiogroup"
          aria-labelledby={`${fieldId}-label`}
          className="grid gap-2 sm:grid-cols-2 s02-list-in"
        >
          {visible.map((template) => {
            const isSelected = template.id === selectedId
            return (
              <button
                key={template.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={disabled}
                onClick={() => select(template.id)}
                data-state={isSelected ? "selected" : "idle"}
                className={cn(
                  "flex min-h-11 min-w-0 flex-col gap-1 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5 text-left outline-none transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
                  isSelected && "border-brand bg-accent text-foreground",
                )}
              >
                <span className="flex min-w-0 items-center gap-1.5 text-sm font-normal">
                  <span
                    aria-hidden="true"
                    data-slot="template-picker-icon-tile"
                    className={cn(
                      "inline-flex size-6 shrink-0 items-center justify-center rounded-md transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      isSelected ? "bg-brand/15 text-brand" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <FileText weight="light" className="size-3.5 shrink-0" />
                  </span>
                  <span className="min-w-0 flex-1 truncate">{template.title}</span>
                  {isSelected ? (
                    <Check
                      weight="light"
                      aria-label="selected"
                      className="size-4 shrink-0 text-brand s02-check-pop"
                    />
                  ) : null}
                </span>
                {template.description ? (
                  <span className="truncate text-xs font-normal text-muted-foreground">{template.description}</span>
                ) : null}
                {template.category ? (
                  <span className="font-dotmatrix text-xs text-muted-foreground">{template.category}</span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}

      {selected ? (
        <div
          key={selected.id}
          data-slot="template-picker-preview"
          className="rounded-lg border border-border/35 bg-muted/40 p-3 s02-pop-in"
          aria-live="polite"
        >
          <p className="pb-1 font-dotmatrix text-xs text-muted-foreground">preview · {selected.title}</p>
          <pre className="max-h-40 overflow-y-auto overscroll-contain font-dotmatrix text-xs whitespace-pre-wrap text-foreground">
            {selected.body}
          </pre>
        </div>
      ) : null}

      <div className="flex justify-end">
        <Button
          type="button"
          size="sm"
          disabled={disabled || !selected}
          className="max-sm:min-h-11"
          onClick={() => selected && onTemplateSelect?.(selected)}
        >
          Use template
        </Button>
      </div>
    </div>
  )
}

export { TemplatePicker }
