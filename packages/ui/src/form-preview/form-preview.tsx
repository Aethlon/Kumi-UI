"use client"

import * as React from "react"
import { ArrowCounterClockwise } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { CheckIcon } from "@kumi/icons"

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
import { Textarea } from "../textarea/textarea"

import {
  formPreviewErrorVariants,
  formPreviewFieldVariants,
  formPreviewSuccessVariants,
  formPreviewVariants,
  type FormPreviewVariantProps,
} from "./form-preview.variants"
import type {
  FormPreviewField,
  FormPreviewProps,
  FormPreviewValues,
} from "./form-preview.types"

function normalizeOptions(field: FormPreviewField) {
  return (field.options ?? []).map((option) =>
    typeof option === "string"
      ? { value: option, label: option }
      : { value: option.value, label: option.label },
  )
}

function buildInitialValues(
  fields: FormPreviewField[],
  initialValues?: FormPreviewValues,
): FormPreviewValues {
  const values: FormPreviewValues = {}
  for (const field of fields) {
    const initial = initialValues?.[field.id]
    if (field.type === "toggle") {
      values[field.id] = initial === true
    } else {
      values[field.id] =
        initial === undefined || typeof initial === "boolean"
          ? ""
          : String(initial)
    }
  }
  return values
}

function displayValue(
  field: FormPreviewField,
  value: string | boolean | undefined,
): string {
  if (field.type === "toggle") return value === true ? "On" : "Off"
  const text = value === undefined || typeof value === "boolean" ? "" : value
  if (text === "") return "—"
  if (field.type === "select") {
    return (
      normalizeOptions(field).find((option) => option.value === text)?.label ??
      text
    )
  }
  return text
}

function FormPreview({
  fields,
  title,
  description,
  submitLabel = "Submit",
  resetLabel = "Reset",
  initialValues,
  disabled = false,
  density,
  className,
  onSubmit,
  onReset,
}: FormPreviewProps & FormPreviewVariantProps) {
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const formRef = React.useRef<HTMLFormElement>(null)
  const [values, setValues] = React.useState<FormPreviewValues>(() =>
    buildInitialValues(fields, initialValues),
  )
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [submitted, setSubmitted] = React.useState<FormPreviewValues | null>(
    null,
  )

  /* Reset local state when the schema itself changes (not on identity alone). */
  const signature = fields
    .map(
      (field) =>
        `${field.id}:${field.type}:${field.required ? "1" : "0"}:${normalizeOptions(field)
          .map((option) => option.value)
          .join(",")}`,
    )
    .join("|")
  const [prevSignature, setPrevSignature] = React.useState(signature)
  if (signature !== prevSignature) {
    setPrevSignature(signature)
    setValues(buildInitialValues(fields, initialValues))
    setErrors({})
    setSubmitted(null)
  }

  const setFieldValue = (id: string, next: string | boolean) => {
    setValues((prev) => ({ ...prev, [id]: next }))
    setErrors((prev) => {
      if (!prev[id]) return prev
      const rest = { ...prev }
      delete rest[id]
      return rest
    })
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    for (const field of fields) {
      if (!field.required) continue
      const value = values[field.id]
      const empty =
        field.type === "toggle"
          ? value !== true
          : typeof value !== "string" || value.trim() === ""
      if (empty) {
        nextErrors[field.id] =
          field.type === "toggle"
            ? `${field.label} must be turned on.`
            : `${field.label} is required.`
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitted(null)
      const firstInvalid = fields.find((field) => nextErrors[field.id])
      if (firstInvalid) {
        formRef.current?.ownerDocument
          .getElementById(`${baseId}-${firstInvalid.id}`)
          ?.focus()
      }
      return
    }

    setErrors({})
    const snapshot = buildInitialValues(fields, values)
    setSubmitted(snapshot)
    onSubmit?.(snapshot)
  }

  const handleReset = () => {
    setValues(buildInitialValues(fields, initialValues))
    setErrors({})
    setSubmitted(null)
    onReset?.()
  }

  return (
    <form
      ref={formRef}
      data-slot="form-preview"
      noValidate
      className={cn(formPreviewVariants({ density }), className)}
      onSubmit={handleSubmit}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {title ? (
            <p className="text-sm font-normal text-foreground">{title}</p>
          ) : null}
          {description ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          className="shrink-0 font-dotmatrix tabular-nums"
        >
          {String(fields.length).padStart(2, "0")} FIELDS
        </Badge>
      </div>

      {fields.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          No fields in this schema yet.
        </p>
      ) : (
        <div key={signature} className="s02-list-in grid gap-4 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100">
          {fields.map((field) => {
            const controlId = `${baseId}-${field.id}`
            const labelId = `${controlId}-label`
            const errorId = `${controlId}-error`
            const error = errors[field.id]
            const hasError = Boolean(error)
            const describedBy = hasError ? errorId : undefined
            const invalid = hasError || undefined
            const required = field.required || undefined
            const value = values[field.id]

            return (
              <div
                key={field.id}
                data-slot="form-preview-field"
                data-field-type={field.type}
                className={formPreviewFieldVariants({
                  layout: field.type === "toggle" ? "inline" : "stacked",
                })}
              >
                <label
                  id={labelId}
                  htmlFor={
                    field.type === "select" || field.type === "toggle"
                      ? undefined
                      : controlId
                  }
                  className="text-sm font-normal text-foreground"
                >
                  {field.label}
                  {field.required ? (
                    <span aria-hidden className="text-rx-rose">
                      *
                    </span>
                  ) : null}
                  {field.required ? (
                    <span className="sr-only">(required)</span>
                  ) : null}
                </label>

                {field.type === "toggle" ? (
                  <Switch
                    id={controlId}
                    aria-labelledby={labelId}
                    aria-invalid={invalid}
                    aria-required={required}
                    aria-describedby={describedBy}
                    checked={value === true}
                    disabled={disabled}
                    onCheckedChange={(checked) =>
                      setFieldValue(field.id, checked)
                    }
                  />
                ) : field.type === "select" ? (
                  <Select
                    value={
                      typeof value === "string" && value !== ""
                        ? value
                        : undefined
                    }
                    disabled={disabled}
                    onValueChange={(next) =>
                      setFieldValue(field.id, next == null ? "" : String(next))
                    }
                  >
                    <SelectTrigger
                      id={controlId}
                      aria-labelledby={labelId}
                      aria-invalid={invalid}
                      aria-required={required}
                      aria-describedby={describedBy}
                      className="w-full"
                    >
                      <SelectValue
                        placeholder={field.placeholder ?? "Select…"}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {normalizeOptions(field).map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : field.type === "textarea" ? (
                  <Textarea
                    id={controlId}
                    rows={3}
                    value={typeof value === "string" ? value : ""}
                    placeholder={field.placeholder}
                    disabled={disabled}
                    aria-invalid={invalid}
                    aria-required={required}
                    aria-describedby={describedBy}
                    onChange={(event) =>
                      setFieldValue(field.id, event.target.value)
                    }
                  />
                ) : (
                  <Input
                    id={controlId}
                    type={field.type}
                    value={typeof value === "string" ? value : ""}
                    placeholder={field.placeholder}
                    disabled={disabled}
                    aria-invalid={invalid}
                    aria-required={required}
                    aria-describedby={describedBy}
                    onChange={(event) =>
                      setFieldValue(field.id, event.target.value)
                    }
                  />
                )}

                {hasError ? (
                  <p
                    key={error}
                    id={errorId}
                    role="alert"
                    className={cn(
                      formPreviewErrorVariants(),
                      field.type === "toggle" && "col-span-2",
                    )}
                  >
                    {error}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button
          type="button"
          variant="outline"
          className="min-h-11 w-full sm:w-auto"
          disabled={disabled}
          onClick={handleReset}
        >
          <ArrowCounterClockwise size={16} weight="light" aria-hidden />
          {resetLabel}
        </Button>
        <Button
          type="submit"
          className="min-h-11 w-full sm:w-auto"
          disabled={disabled}
        >
          {submitLabel}
        </Button>
      </div>

      {submitted ? (
        <div
          data-slot="form-preview-success"
          role="status"
          className={cn(formPreviewSuccessVariants(), "s02-pop-in mt-4 motion-reduce:animate-none")}
        >
          <div className="flex items-center gap-3">
            <span className="s02-check-pop grid size-8 shrink-0 place-items-center rounded-full bg-rx-emerald/15 text-rx-emerald motion-reduce:animate-none">
              <CheckIcon size={16} aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-normal text-foreground">Submitted</p>
              <p className="text-xs font-normal text-muted-foreground">
                Thanks — your values were received.
              </p>
            </div>
            <span className="ml-auto shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
              {String(fields.length).padStart(2, "0")} VALUES
            </span>
          </div>
          <dl className="mt-3 grid gap-1.5">
            {fields.map((field) => (
              <div
                key={field.id}
                className="flex items-baseline justify-between gap-4 border-t border-border/35 pt-1.5 first:border-t-0 first:pt-0"
              >
                <dt className="shrink-0 text-sm font-normal text-muted-foreground">
                  {field.label}
                </dt>
                <dd className="min-w-0 text-right font-dotmatrix text-sm break-words text-foreground">
                  {displayValue(field, submitted[field.id])}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </form>
  )
}

export { FormPreview }
