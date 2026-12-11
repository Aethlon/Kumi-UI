import * as React from "react"

import { Button } from "../button/button"
import { Field } from "../field/field"
import { Input } from "../input/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "../native-select/native-select"
import { Switch } from "../switch/switch"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

interface GenerativeField {
  name: string
  label: string
  type: "text" | "number" | "select" | "switch" | "textarea"
  options?: string[]
  placeholder?: string
  defaultValue?: string | boolean
}

function GenerativeForm({
  fields,
  submitLabel = "Submit",
  onSubmit,
  className,
}: {
  fields: GenerativeField[]
  submitLabel?: string
  onSubmit?: (values: Record<string, string | boolean>) => void
  className?: string
}) {
  const [values, setValues] = React.useState<Record<string, string | boolean>>(
    () =>
      Object.fromEntries(fields.map((field) => [field.name, field.defaultValue ?? ""])),
  )
  const [submitted, setSubmitted] = React.useState(false)

  function set(name: string, value: string | boolean) {
    setSubmitted(false)
    setValues((current) => ({ ...current, [name]: value }))
  }

  return (
    <form
      data-slot="generative-form"
      className={cn("grid w-full max-w-sm gap-4", className)}
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
        onSubmit?.(values)
      }}
    >
      {fields.map((field) => (
        <Field key={field.name} label={field.label}>
          {field.type === "select" ? (
            <NativeSelect
              value={String(values[field.name] ?? "")}
              onChange={(event) => set(field.name, event.target.value)}
            >
              {(field.options ?? []).map((option) => (
                <NativeSelectOption key={option} value={option}>
                  {option}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          ) : field.type === "switch" ? (
            <span className="inline-flex min-h-11 items-center gap-2 py-1">
              <Switch
                checked={values[field.name] === true}
                onCheckedChange={(checked) => set(field.name, checked === true)}
              />
              <span
                aria-hidden
                className={cn(
                  "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)]",
                  values[field.name] === true ? "bg-rx-emerald" : "bg-muted-foreground/40",
                )}
              />
              <span
                key={values[field.name] === true ? "on" : "off"}
                className="s02-pop-in text-sm font-normal text-muted-foreground motion-reduce:animate-none"
              >
                {values[field.name] === true ? "On" : "Off"}
              </span>
            </span>
          ) : field.type === "textarea" ? (
            <Textarea
              placeholder={field.placeholder}
              value={String(values[field.name] ?? "")}
              onChange={(event) => set(field.name, event.target.value)}
            />
          ) : (
            <Input
              type={field.type === "number" ? "number" : "text"}
              placeholder={field.placeholder}
              value={String(values[field.name] ?? "")}
              onChange={(event) => set(field.name, event.target.value)}
            />
          )}
        </Field>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" className="min-h-11 w-fit">
          {submitLabel}
        </Button>
        {submitted ? (
          <span
            role="status"
            className="s02-pop-in inline-flex items-center gap-1.5 text-sm font-normal text-foreground motion-reduce:animate-none"
          >
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
            Submitted
          </span>
        ) : null}
      </div>
    </form>
  )
}

export { GenerativeForm }
export type { GenerativeField }
