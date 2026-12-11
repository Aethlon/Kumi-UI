import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { parameterInputVariants, type ParameterInputVariantProps } from "./parameter-input.variants"
import type { ParameterDefinition, ParameterInputProps } from "./parameter-input.types"

/*
 * ParameterInput — named, typed fields for one composer/run invocation.
 * Each definition renders the control for its type (text, number, boolean
 * toggle, or select) and writes back into a single record keyed by name.
 */
function sanitize(text: string): string {
  return text.replace(/[^A-Za-z0-9_-]+/g, "-")
}

function ParameterInput({
  label = "Parameters",
  parameters,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: ParameterInputProps & ParameterInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `parameter-input-${generatedId}`
  const [internal, setInternal] = React.useState<Record<string, string>>(() => {
    const initial: Record<string, string> = { ...(defaultValue ?? {}) }
    for (const parameter of parameters) {
      if (initial[parameter.name] === undefined && parameter.defaultValue !== undefined) {
        initial[parameter.name] = parameter.defaultValue
      }
    }
    return initial
  })
  const current = value ?? internal

  function effectiveValue(parameter: ParameterDefinition): string {
    return current[parameter.name] ?? parameter.defaultValue ?? ""
  }

  function commit(next: Record<string, string>) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function setValue(name: string, next: string) {
    commit({ ...current, [name]: next })
  }

  const filled = parameters.filter((parameter) => effectiveValue(parameter) !== "").length

  return (
    <div
      data-slot="parameter-input"
      data-filled={filled}
      data-total={parameters.length}
      className={cn(parameterInputVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={filled} className="s02-pop-in inline-block">
            {filled}/{parameters.length} set
          </span>
        </span>
      </div>
      <div
        aria-hidden
        data-slot="parameter-input-progress"
        className="h-1 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${parameters.length === 0 ? 0 : (filled / parameters.length) * 100}%` }}
        />
      </div>

      {parameters.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No parameters defined.</p>
      ) : (
        <div className="grid gap-3" role="group" aria-labelledby={`${groupId}-label`}>
          {parameters.map((parameter) => {
            const fieldId = `${groupId}-${sanitize(parameter.name)}`
            const hintId = `${fieldId}-hint`
            const fieldLabel = parameter.label ?? parameter.name
            const fieldType = parameter.type ?? "string"
            const describedBy = parameter.description ? hintId : undefined
            return (
              <div key={parameter.name} className="grid gap-1">
                <label htmlFor={fieldId} className="flex items-baseline gap-1.5 text-xs font-normal text-muted-foreground">
                  <span className="font-dotmatrix text-foreground">{parameter.name}</span>
                  <span>{fieldLabel}</span>
                  {parameter.required ? (
                    <span aria-hidden className="text-rx-rose">
                      *
                    </span>
                  ) : null}
                  {parameter.required ? <span className="sr-only">(required)</span> : null}
                </label>

                {fieldType === "boolean" ? (
                  <div>
                    <Button
                      type="button"
                      id={fieldId}
                      variant="secondary"
                      size="sm"
                      disabled={disabled}
                      aria-pressed={effectiveValue(parameter) === "true"}
                      aria-describedby={describedBy}
                      onClick={() => setValue(parameter.name, effectiveValue(parameter) === "true" ? "false" : "true")}
                      className={cn(
                        "min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-7",
                        effectiveValue(parameter) === "true" && "border-brand text-foreground"
                      )}
                    >
                      {effectiveValue(parameter) === "true" ? (
                        <span key="on" className="s02-check-pop inline-flex" data-icon="inline-start">
                          <Check size={14} weight="light" aria-hidden />
                        </span>
                      ) : null}
                      {effectiveValue(parameter) === "true" ? "True" : "False"}
                    </Button>
                  </div>
                ) : fieldType === "select" ? (
                  <select
                    id={fieldId}
                    value={effectiveValue(parameter)}
                    disabled={disabled}
                    required={parameter.required}
                    aria-describedby={describedBy}
                    onChange={(event) => setValue(parameter.name, event.target.value)}
                    className="min-h-11 w-full min-w-0 rounded-lg border border-border/35 bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground outline-none transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/65 focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none sm:min-h-9"
                  >
                    <option value="">Select…</option>
                    {(parameter.options ?? []).map((option) => {
                      const optionValue = typeof option === "string" ? option : option.value
                      const optionLabel = typeof option === "string" ? option : (option.label ?? option.value)
                      return (
                        <option key={optionValue} value={optionValue}>
                          {optionLabel}
                        </option>
                      )
                    })}
                  </select>
                ) : (
                  <Input
                    id={fieldId}
                    type={fieldType === "number" ? "number" : "text"}
                    value={effectiveValue(parameter)}
                    disabled={disabled}
                    required={parameter.required}
                    aria-describedby={describedBy}
                    placeholder={parameter.placeholder ?? fieldLabel}
                    onChange={(event) => setValue(parameter.name, event.target.value)}
                  />
                )}

                {parameter.description ? (
                  <p id={hintId} className="text-xs font-normal text-muted-foreground">
                    {parameter.description}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { ParameterInput }
