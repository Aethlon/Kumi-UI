import * as React from "react"
import {
  EnvelopeSimpleIcon as EnvelopeSimple,
  HashIcon as Hash,
  PlainListIcon as List,
  SparkleIcon as Sparkle,
  TextAaIcon as TextAa,
  ToggleLeftIcon as ToggleLeft,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { Switch } from "../switch/switch"
import { aiFormBuilderVariants, type AiFormBuilderVariantProps } from "./ai-form-builder.variants"
import type {
  AiFormBuilderField,
  AiFormBuilderFieldDraft,
  AiFormBuilderFieldKind,
  AiFormBuilderProps,
} from "./ai-form-builder.types"

const KIND_LABEL: Record<AiFormBuilderFieldKind, string> = {
  text: "TEXT",
  email: "EMAIL",
  number: "NUMBER",
  select: "SELECT",
  toggle: "TOGGLE",
}

const PALETTE: {
  kind: AiFormBuilderFieldKind
  label: string
  icon: typeof TextAa
}[] = [
  { kind: "text", label: "Text", icon: TextAa },
  { kind: "email", label: "Email", icon: EnvelopeSimple },
  { kind: "number", label: "Number", icon: Hash },
  { kind: "select", label: "Select", icon: List },
  { kind: "toggle", label: "Toggle", icon: ToggleLeft },
]

const DEFAULT_INITIAL: readonly AiFormBuilderFieldDraft[] = [
  { kind: "text", label: "Full name", placeholder: "Jane Doe" },
]

const DEFAULT_SUGGESTED: readonly AiFormBuilderFieldDraft[] = [
  { kind: "text", label: "Full name", placeholder: "Jane Doe" },
  { kind: "email", label: "Email address", placeholder: "jane@example.com" },
  { kind: "select", label: "Plan", options: ["Starter", "Team", "Scale"] },
  { kind: "toggle", label: "Notify me of updates" },
]

function defaultDraft(kind: AiFormBuilderFieldKind): AiFormBuilderFieldDraft {
  switch (kind) {
    case "email":
      return { kind, label: "Email field", placeholder: "jane@example.com" }
    case "number":
      return { kind, label: "Number field", placeholder: "0" }
    case "select":
      return { kind, label: "Select field", options: ["Option 1", "Option 2"] }
    case "toggle":
      return { kind, label: "Toggle field" }
    default:
      return { kind: "text", label: "Text field", placeholder: "Type here" }
  }
}

function uniqueLabel(base: string, taken: ReadonlySet<string>): string {
  if (!taken.has(base)) return base
  let suffix = 2
  while (taken.has(`${base} ${suffix}`)) suffix += 1
  return `${base} ${suffix}`
}

function AiFormBuilder({
  className,
  variant,
  size,
  title = "New form",
  description,
  initialFields,
  suggestedFields,
  generateLabel = "Generate fields",
  submitLabel = "Submit",
  disabled = false,
  onFieldsChange,
  onSubmit,
  ...props
}: AiFormBuilderProps & AiFormBuilderVariantProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const counterRef = React.useRef(0)

  function createField(
    draft: AiFormBuilderFieldDraft,
    taken: ReadonlySet<string>,
  ): AiFormBuilderField {
    counterRef.current += 1
    return {
      ...draft,
      id: `ai-form-field-${uid}-${counterRef.current}`,
      label: uniqueLabel(draft.label, taken),
      options: draft.options ? [...draft.options] : undefined,
    }
  }

  function buildFields(drafts: readonly AiFormBuilderFieldDraft[]): AiFormBuilderField[] {
    const taken = new Set<string>()
    return drafts.map((draft) => {
      const field = createField(draft, taken)
      taken.add(field.label)
      return field
    })
  }

  const [fields, setFields] = React.useState<AiFormBuilderField[]>(() =>
    buildFields(initialFields ?? DEFAULT_INITIAL),
  )
  const [values, setValues] = React.useState<Record<string, string | boolean>>({})

  function applyFields(next: AiFormBuilderField[]) {
    setFields(next)
    onFieldsChange?.(next.map((field) => ({ ...field })))
  }

  function appendDrafts(drafts: readonly AiFormBuilderFieldDraft[]) {
    const taken = new Set(fields.map((field) => field.label))
    const additions = drafts.map((draft) => {
      const field = createField(draft, taken)
      taken.add(field.label)
      return field
    })
    applyFields([...fields, ...additions])
  }

  function removeField(id: string) {
    applyFields(fields.filter((field) => field.id !== id))
    setValues((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  function setValue(id: string, value: string | boolean) {
    setValues((current) => ({ ...current, [id]: value }))
  }

  function handleGenerate() {
    appendDrafts(suggestedFields ?? DEFAULT_SUGGESTED)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized: Record<string, string | boolean> = {}
    for (const field of fields) {
      normalized[field.id] = values[field.id] ?? (field.kind === "toggle" ? false : "")
    }
    onSubmit?.(normalized)
  }

  return (
    <section
      data-slot="ai-form-builder"
      aria-label={title}
      className={cn(aiFormBuilderVariants({ variant, size }), className)}
      {...props}
    >
      <header className="flex min-w-0 flex-wrap items-start justify-between gap-3 border-b border-border/35 px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-normal tracking-tight text-foreground">
            {title}
          </h3>
          {description ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
            {fields.length} {fields.length === 1 ? "FIELD" : "FIELDS"}
          </Badge>
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            onClick={handleGenerate}
            className="gap-1.5"
          >
            <Sparkle size={16} weight="light" aria-hidden data-icon="inline-start" />
            {generateLabel}
          </Button>
        </div>
      </header>

      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
        <aside
          aria-label="Field palette"
          className="min-w-0 border-b border-border/35 p-3 sm:border-r sm:border-b-0"
        >
          <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
            Add field
          </p>
          <div role="group" aria-label="Field palette" className="mt-2 flex flex-wrap gap-1.5 sm:flex-col sm:flex-nowrap">
            {PALETTE.map(({ kind, label, icon: Icon }) => (
              <Button
                key={kind}
                type="button"
                variant="secondary"
                size="sm"
                disabled={disabled}
                onClick={() => appendDrafts([defaultDraft(kind)])}
                className="min-w-0 justify-start gap-1.5"
              >
                <Icon size={16} weight="light" aria-hidden data-icon="inline-start" />
                <span className="truncate">{label}</span>
              </Button>
            ))}
          </div>
          <p className="mt-3 hidden text-xs font-normal text-muted-foreground sm:block">
            Added fields appear in the live preview.
          </p>
        </aside>

        <div className="min-w-0 p-3 sm:p-4">
          <p className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
            Live preview
          </p>
          {fields.length === 0 ? (
            <p className="s02-pop-in mt-3 rounded-lg border border-border/35 bg-background/85 px-3 py-4 text-sm font-normal text-muted-foreground motion-reduce:animate-none">
              No fields yet. Add a field from the palette or generate a suggested set.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 grid min-w-0 gap-3">
              {fields.map((field, index) => {
                const labelId = `${uid}-${field.id}-label`
                const controlId = `${uid}-${field.id}-control`
                const value = values[field.id]
                return (
                  /* Row markup is intentionally self-contained and token-based
                     (no schema-builder import); it is duplicated here in
                     minimal form per the brief. */
                  <div
                    key={field.id}
                    data-slot="ai-form-builder-field"
                    data-kind={field.kind}
                    style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
                    className="s02-pop-in min-w-0 rounded-lg border border-border/35 bg-background/85 p-3 transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] hover:border-border focus-within:border-brand/50 motion-reduce:animate-none motion-reduce:transition-none"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {field.kind === "text" ||
                      field.kind === "email" ||
                      field.kind === "number" ? (
                        <label
                          id={labelId}
                          htmlFor={controlId}
                          className="min-w-0 flex-1 truncate text-sm font-normal text-foreground"
                        >
                          {field.label}
                        </label>
                      ) : (
                        <span
                          id={labelId}
                          className="min-w-0 flex-1 truncate text-sm font-normal text-foreground"
                        >
                          {field.label}
                        </span>
                      )}
                      <Badge variant="outline" className="shrink-0 font-dotmatrix">
                        {KIND_LABEL[field.kind]}
                      </Badge>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        disabled={disabled}
                        aria-label={`Remove ${field.label}`}
                        onClick={() => removeField(field.id)}
                        className="min-h-11 min-w-11 shrink-0"
                      >
                        <Trash size={16} weight="light" aria-hidden />
                      </Button>
                    </div>

                    <div className="mt-2 min-w-0">
                      {field.kind === "select" ? (
                        <Select
                          value={value ? String(value) : undefined}
                          disabled={disabled}
                          onValueChange={(next) =>
                            setValue(field.id, next ? String(next) : "")
                          }
                        >
                          <SelectTrigger
                            id={controlId}
                            aria-labelledby={labelId}
                            className="w-full min-w-0"
                          >
                            <SelectValue placeholder="Choose an option" />
                          </SelectTrigger>
                          <SelectContent>
                            {(field.options ?? ["Option 1", "Option 2"]).map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : field.kind === "toggle" ? (
                        <span className="inline-flex items-center gap-2">
                          <Switch
                            id={controlId}
                            aria-labelledby={labelId}
                            checked={value === true}
                            disabled={disabled}
                            onCheckedChange={(checked) =>
                              setValue(field.id, checked === true)
                            }
                          />
                          <span className="font-dotmatrix text-xs text-muted-foreground">
                            <span
                              aria-hidden
                              data-slot="ai-form-builder-toggle-dot"
                              className={cn(
                                "mr-1.5 inline-block size-1.5 rounded-full align-middle transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                                value === true ? "bg-rx-emerald" : "bg-muted-foreground/40",
                              )}
                            />
                            {value === true ? "ON" : "OFF"}
                          </span>
                        </span>
                      ) : (
                        <Input
                          id={controlId}
                          type={field.kind}
                          placeholder={field.placeholder}
                          disabled={disabled}
                          value={value ? String(value) : ""}
                          onChange={(event) => setValue(field.id, event.target.value)}
                        />
                      )}
                    </div>
                  </div>
                )
              })}
              <Button type="submit" disabled={disabled} className="w-full sm:w-fit">
                {submitLabel}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export { AiFormBuilder }
