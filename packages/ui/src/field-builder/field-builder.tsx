import * as React from "react"
import { PlusIcon as Plus, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Separator } from "../separator/separator"
import { Switch } from "../switch/switch"
import { fieldBuilderVariants, fieldTypeChipVariants, type FieldBuilderVariantProps } from "./field-builder.variants"
import type { FieldBuilderFieldType, FieldBuilderProps, FieldConfig } from "./field-builder.types"

const FIELD_TYPES: Array<{ value: FieldBuilderFieldType; label: string }> = [
  { value: "text", label: "text" },
  { value: "email", label: "email" },
  { value: "number", label: "number" },
  { value: "select", label: "select" },
  { value: "toggle", label: "toggle" },
]

const DEFAULT_CONFIG: FieldConfig = {
  label: "Full name",
  type: "text",
  placeholder: "Enter text…",
  required: false,
  disabled: false,
  options: ["Option 1", "Option 2"],
}

function mergeConfig(partial?: Partial<FieldConfig>): FieldConfig {
  return {
    ...DEFAULT_CONFIG,
    ...partial,
    options: partial?.options ? [...partial.options] : [...DEFAULT_CONFIG.options],
  }
}

/**
 * FieldBuilder — a configurator panel for ONE field, edited deeply:
 * label, control type, placeholder, required/disabled flags and (for
 * select) the choice list, with a live preview of the configured field.
 * For editing many fields at once, compose several builders (or a schema
 * editor) instead.
 */
function FieldBuilder({
  title = "Field",
  value,
  defaultValue,
  onChange,
  disabled = false,
  showPreview = true,
  className,
  variant,
  size: density,
  ...props
}: FieldBuilderProps & FieldBuilderVariantProps) {
  const [internal, setInternal] = React.useState<FieldConfig>(() => mergeConfig(defaultValue))
  const [previewOn, setPreviewOn] = React.useState(false)
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")

  const config: FieldConfig = value ?? internal
  const options = config.options ?? []
  const previewDisabled = disabled || config.disabled
  const displayLabel = config.label.trim() || "Untitled field"

  const labelId = `${uid}-label`
  const placeholderId = `${uid}-placeholder`
  const requiredId = `${uid}-required`
  const fieldDisabledId = `${uid}-disabled`
  const previewId = `${uid}-preview`

  function commit(next: FieldConfig) {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  function update(patch: Partial<FieldConfig>) {
    commit({ ...config, ...patch, options: patch.options ?? options })
  }

  function updateOption(index: number, next: string) {
    update({ options: options.map((option, i) => (i === index ? next : option)) })
  }

  function addOption() {
    update({ options: [...options, `Option ${options.length + 1}`] })
  }

  function removeOption(index: number) {
    update({ options: options.filter((_, i) => i !== index) })
  }

  const requiredMark = config.required ? (
    <>
      <span aria-hidden="true" data-slot="field-builder-required-mark" className="text-destructive">
        {" "}
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  ) : null

  return (
    <div
      data-slot="field-builder"
      className={cn(fieldBuilderVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-normal text-foreground">{title}</span>
        <Badge key={config.type} variant="secondary" className="font-dotmatrix uppercase s02-pop-in motion-reduce:animate-none">
          {config.type}
        </Badge>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="grid min-w-0 gap-1.5">
          <label htmlFor={labelId} className="text-sm font-normal text-foreground">
            Label
          </label>
          <Input
            id={labelId}
            value={config.label}
            disabled={disabled}
            placeholder="Field label"
            onChange={(event) => update({ label: event.target.value })}
          />
        </div>

        <div className="grid min-w-0 gap-1.5">
          <span className="text-sm font-normal text-foreground">Field type</span>
          <div role="group" aria-label="Field type" className="flex flex-wrap gap-1.5">
            {FIELD_TYPES.map((fieldType) => (
              <button
                key={fieldType.value}
                type="button"
                data-slot="field-builder-type-chip"
                aria-pressed={config.type === fieldType.value}
                disabled={disabled}
                onClick={() => update({ type: fieldType.value })}
                className={cn(fieldTypeChipVariants())}
              >
                {fieldType.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 gap-1.5">
          <label htmlFor={placeholderId} className="text-sm font-normal text-foreground">
            Placeholder
          </label>
          <Input
            id={placeholderId}
            value={config.placeholder}
            disabled={disabled}
            placeholder="Placeholder text"
            onChange={(event) => update({ placeholder: event.target.value })}
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/30 px-3 py-2.5">
            <span className="min-w-0">
              <label htmlFor={requiredId} className="block cursor-pointer text-sm font-normal text-foreground">
                Required
              </label>
              <span className="block text-xs font-normal text-muted-foreground">Must be filled in</span>
            </span>
            <Switch
              id={requiredId}
              size="sm"
              aria-label="Required"
              checked={config.required}
              disabled={disabled}
              onCheckedChange={(checked) => update({ required: checked === true })}
            />
          </div>
          <div className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border/35 bg-muted/30 px-3 py-2.5">
            <span className="min-w-0">
              <label htmlFor={fieldDisabledId} className="block cursor-pointer text-sm font-normal text-foreground">
                Disabled
              </label>
              <span className="block text-xs font-normal text-muted-foreground">Field cannot be edited</span>
            </span>
            <Switch
              id={fieldDisabledId}
              size="sm"
              aria-label="Disabled"
              checked={config.disabled}
              disabled={disabled}
              onCheckedChange={(checked) => update({ disabled: checked === true })}
            />
          </div>
        </div>

        {config.type === "select" ? (
          <div data-slot="field-builder-options" className="s02-list-in grid min-w-0 gap-1.5 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-normal text-foreground">Options</span>
              <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
                {options.length} {options.length === 1 ? "OPTION" : "OPTIONS"}
              </span>
            </div>
            {options.length === 0 ? (
              <p className="text-xs font-normal text-muted-foreground">
                No options yet. Add one to preview the choices.
              </p>
            ) : (
              <div className="grid gap-1.5">
                {options.map((option, index) => {
                  const optionId = `${uid}-option-${index}`
                  return (
                    <div key={index} className="flex min-w-0 items-center gap-2">
                      <span aria-hidden="true" className="w-6 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <label htmlFor={optionId} className="sr-only">
                        Option {index + 1}
                      </label>
                      <Input
                        id={optionId}
                        value={option}
                        disabled={disabled}
                        placeholder={`Option ${index + 1}`}
                        onChange={(event) => updateOption(index, event.target.value)}
                        className="min-w-0 flex-1"
                      />
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        aria-label={`Remove option ${index + 1}`}
                        disabled={disabled}
                        onClick={() => removeOption(index)}
                        className="min-h-11 min-w-11 shrink-0 focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <X size={16} weight="light" aria-hidden />
                      </Button>
                    </div>
                  )
                })}
              </div>
            )}
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={disabled}
              onClick={addOption}
              className="mt-1 min-h-11 justify-self-start focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Plus size={16} weight="light" aria-hidden data-icon="inline-start" />
              Add option
            </Button>
          </div>
        ) : null}
      </div>

      {showPreview ? (
        <>
          <Separator className="my-4 bg-border/35" />
          <section
            data-slot="field-builder-preview"
            aria-label="Field preview"
            className="min-w-0 rounded-lg border border-border/35 bg-muted/20 p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
                Preview
              </span>
              <span className="flex flex-wrap items-center gap-1.5">
                {config.required ? (
                  <Badge variant="outline" className="font-dotmatrix uppercase">
                    Required
                  </Badge>
                ) : null}
                {config.disabled ? (
                  <Badge variant="secondary" className="font-dotmatrix uppercase">
                    Disabled
                  </Badge>
                ) : null}
                <Badge variant="outline" className="font-dotmatrix uppercase">
                  {config.type}
                </Badge>
              </span>
            </div>

            <div key={config.type} className="s02-pop-in mt-3 grid min-w-0 gap-1.5 motion-reduce:animate-none">
              <label htmlFor={previewId} className="text-sm font-normal text-foreground">
                {displayLabel}
                {requiredMark}
              </label>

              {config.type === "toggle" ? (
                <div className="flex items-center gap-2.5">
                  <Switch
                    id={previewId}
                    aria-label={displayLabel}
                    checked={previewOn}
                    disabled={previewDisabled}
                    onCheckedChange={(checked) => setPreviewOn(checked === true)}
                  />
                  <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
                    {previewOn ? "ON" : "OFF"}
                  </span>
                </div>
              ) : config.type === "select" ? (
                <select
                  id={previewId}
                  disabled={previewDisabled}
                  required={config.required}
                  aria-required={config.required || undefined}
                  className="min-h-9 w-full min-w-0 rounded-lg bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/65 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
                >
                  <option value="">{config.placeholder.trim() || "Select an option"}</option>
                  {options.map((option, index) => (
                    <option key={index} value={option}>
                      {option.trim() || `Option ${index + 1}`}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id={previewId}
                  type={config.type}
                  inputMode={config.type === "number" ? "numeric" : config.type === "email" ? "email" : "text"}
                  placeholder={config.placeholder || undefined}
                  disabled={previewDisabled}
                  required={config.required}
                  aria-required={config.required || undefined}
                />
              )}
            </div>
          </section>
        </>
      ) : null}
    </div>
  )
}

export { FieldBuilder }
