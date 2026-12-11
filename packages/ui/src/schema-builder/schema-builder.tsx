import * as React from "react"
import { Plus, Trash } from "@phosphor-icons/react"

import { ChevronDownIcon, ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select"
import { Switch } from "../switch/switch"
import { schemaBuilderVariants, type SchemaBuilderVariantProps } from "./schema-builder.variants"
import {
  DEFAULT_SCHEMA_FIELDS,
  type SchemaBuilderProps,
  type SchemaField,
  type SchemaFieldType,
} from "./schema-builder.types"

const FIELD_TYPES: SchemaFieldType[] = ["string", "number", "boolean", "enum"]

function isFieldType(value: unknown): value is SchemaFieldType {
  return typeof value === "string" && (FIELD_TYPES as string[]).includes(value)
}

/** JSON-ish readout of the live schema; blank names fall back to `field_<n>`. */
function readoutFor(fields: SchemaField[]): string {
  return JSON.stringify(
    fields.map((field, index) => ({
      name: field.name.trim() || `field_${index + 1}`,
      type: field.type,
      required: field.required,
    })),
    null,
    2,
  )
}

function nextFieldId(fields: SchemaField[]): string {
  const taken = new Set(fields.map((field) => field.id))
  let suffix = 1
  while (taken.has(`field-${suffix}`)) suffix += 1
  return `field-${suffix}`
}

function SchemaBuilder({
  className,
  variant,
  size,
  value,
  defaultValue,
  onChange,
  disabled = false,
  addLabel = "Add field",
  emptyLabel = "No fields yet. Add a field to start your schema.",
  ...props
}: SchemaBuilderProps & SchemaBuilderVariantProps) {
  const [internalFields, setInternalFields] = React.useState<SchemaField[]>(
    defaultValue ?? DEFAULT_SCHEMA_FIELDS,
  )
  const fields = value ?? internalFields
  const requiredCount = fields.filter((field) => field.required).length

  function commit(next: SchemaField[]) {
    if (value === undefined) setInternalFields(next)
    onChange?.(next)
  }

  function updateField(index: number, patch: Partial<SchemaField>) {
    commit(fields.map((field, i) => (i === index ? { ...field, ...patch } : field)))
  }

  function addField() {
    commit([...fields, { id: nextFieldId(fields), name: "", type: "string", required: false }])
  }

  function removeField(index: number) {
    commit(fields.filter((_, i) => i !== index))
  }

  function moveField(index: number, direction: -1 | 1) {
    const target = index + direction
    if (target < 0 || target >= fields.length) return
    const next = [...fields]
    const [moved] = next.splice(index, 1)
    if (!moved) return
    next.splice(target, 0, moved)
    commit(next)
  }

  return (
    <div
      data-slot="schema-builder"
      className={cn(schemaBuilderVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-normal text-foreground">Schema fields</p>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {requiredCount} required
        </span>
      </div>

      {fields.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/30 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ul data-slot="schema-builder-rows" className="s02-list-in flex min-w-0 flex-col gap-2">
          {fields.map((field, index) => (
            <li
              key={field.id}
              data-slot="schema-builder-field"
              className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border/35 bg-muted/30 px-2 py-2 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] hover:border-border/35 hover:bg-muted/45 motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="w-6 shrink-0 text-center font-dotmatrix text-xs text-muted-foreground tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-[1_1_9rem]">
                <Input
                  value={field.name}
                  disabled={disabled}
                  placeholder="field_name"
                  aria-label={`Name of field ${index + 1}`}
                  onChange={(event) => updateField(index, { name: event.target.value })}
                />
              </div>

              <Select
                value={field.type}
                disabled={disabled}
                onValueChange={(next) => {
                  if (isFieldType(next)) updateField(index, { type: next })
                }}
              >
                <SelectTrigger
                  size="sm"
                  aria-label={`Type of field ${index + 1}`}
                  className="w-32 shrink-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FIELD_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <span className="flex shrink-0 items-center gap-1.5">
                <Switch
                  size="sm"
                  checked={field.required}
                  disabled={disabled}
                  aria-label={`Mark field ${index + 1} as required`}
                  onCheckedChange={(checked) => updateField(index, { required: checked })}
                />
                <span className="text-xs font-normal text-muted-foreground">Required</span>
              </span>

              <span className="ml-auto flex shrink-0 items-center gap-0.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={disabled || index === 0}
                  aria-label={`Move field ${index + 1} up`}
                  onClick={() => moveField(index, -1)}
                >
                  <ChevronUpIcon aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={disabled || index === fields.length - 1}
                  aria-label={`Move field ${index + 1} down`}
                  onClick={() => moveField(index, 1)}
                >
                  <ChevronDownIcon aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  disabled={disabled}
                  aria-label={`Remove field ${index + 1}`}
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => removeField(index)}
                >
                  <Trash size={16} weight="light" aria-hidden />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled}
          onClick={addField}
        >
          <Plus data-icon="inline-start" size={16} weight="light" aria-hidden />
          {addLabel}
        </Button>
      </div>

      <div
        data-slot="schema-builder-footer"
        role="region"
        aria-label="Generated schema readout"
        className="flex min-w-0 flex-col gap-2 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
            Schema readout
          </span>
          <Badge variant="secondary" className="font-dotmatrix tabular-nums">
            {fields.length} {fields.length === 1 ? "field" : "fields"}
          </Badge>
        </div>
        <pre
          data-slot="schema-builder-readout"
          className="min-w-0 overflow-x-auto font-dotmatrix text-xs leading-relaxed whitespace-pre text-muted-foreground tabular-nums"
        >
          {readoutFor(fields)}
        </pre>
      </div>
    </div>
  )
}

export { SchemaBuilder }
