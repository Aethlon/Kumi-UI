import * as React from "react"
import {
  CheckIcon as Check,
  HashIcon as Hash,
  WarningCircleIcon as WarningCircle,
} from "@kumi/icons"

import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../input-group/input-group"
import { cn } from "@kumi/utils"

import { slugInputVariants, type SlugInputVariantProps } from "./slug-input.variants"
import type { SlugInputProps } from "./slug-input.types"

/** Slugify free text: lowercase ASCII, hyphen-separated, length-capped. */
function slugifySlug(value: string, maxLength = 60): string {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return slug.slice(0, maxLength).replace(/-+$/g, "")
}

function validateSlugValue(value: string, options?: { required?: boolean }): string | null {
  if (!value) return options?.required ? "Enter a slug." : null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    return "Use lowercase letters, numbers and hyphens only."
  }
  return null
}

function SlugInput({
  className,
  inputClassName,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  source,
  prefix = "",
  maxLength = 60,
  onChange,
  onBlur,
  onValueChange,
  required,
  placeholder = "my-page-slug",
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ref,
  ...props
}: SlugInputProps & SlugInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const [touched, setTouched] = React.useState(false)
  const [dirty, setDirty] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(() =>
    value !== undefined && value !== null
      ? String(value)
      : slugifySlug(String(defaultValue ?? source ?? ""), maxLength),
  )
  const current = value !== undefined && value !== null ? String(value) : internal

  React.useEffect(() => {
    if (source !== undefined && !dirty && value === undefined) {
      const next = slugifySlug(source, maxLength)
      setInternal(next)
      onValueChange?.(next)
    }
    // onValueChange intentionally excluded: sync only when the source changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, dirty, value, maxLength])

  const validationError = validateSlugValue(current, { required })
  const shownError = error ?? (touched ? validationError : undefined)
  const isValid = !validationError && current.length > 0
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const slug = slugifySlug(event.target.value, maxLength)
    setDirty(true)
    if (value === undefined || value === null) setInternal(slug)
    onChange?.(event)
    onValueChange?.(slug)
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    setTouched(true)
    onBlur?.(event)
  }

  return (
    <div data-slot="slug-input" data-valid={isValid || undefined} data-invalid={shownError ? true : undefined} className={cn(slugInputVariants({ size }), className)}>
      {label ? (
        <label htmlFor={id} className="text-sm font-normal text-foreground">
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose"> *</span>
          ) : null}
        </label>
      ) : null}
      <InputGroup>
        <InputGroupAddon align="inline-start">
          {prefix ? (
            <InputGroupText className="font-dotmatrix text-xs">{prefix}</InputGroupText>
          ) : (
            <Hash size={16} weight="light" aria-hidden />
          )}
        </InputGroupAddon>
        <InputGroupInput
          ref={ref}
          id={id}
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          maxLength={maxLength}
          value={current}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={shownError ? true : ariaInvalid}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={handleBlur}
          className={cn("font-dotmatrix", inputClassName)}
          {...props}
        />
        {shownError ? (
          <InputGroupAddon align="inline-end" className="text-destructive">
            <WarningCircle size={16} weight="light" aria-hidden />
          </InputGroupAddon>
        ) : isValid ? (
          <InputGroupAddon align="inline-end" className="text-rx-emerald">
            <Check size={16} weight="light" aria-hidden className="s02-pop-in" />
            <span className="sr-only">Slug is valid</span>
          </InputGroupAddon>
        ) : null}
        <InputGroupAddon align="inline-end">
          <InputGroupText aria-hidden className="font-dotmatrix text-xs">
            {current.length + "/" + (maxLength ?? 60)}
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <div
        data-slot="slug-input-message"
        data-open={shownError || hint ? true : undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span aria-hidden className="block text-xs">&nbsp;</span>
          )}
        </div>
      </div>
    </div>
  )
}

export { SlugInput }

