import * as React from "react"

import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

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

  function set(name: string, value: string | boolean) {
    setValues((current) => ({ ...current, [name]: value }))
  }

  return (
    <form
      data-slot="generative-form"
      className={cn("grid w-full max-w-sm gap-4", className)}
      onSubmit={(event) => {
        event.preventDefault()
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
            <span className="inline-flex items-center gap-2 py-1">
              <Switch
                checked={values[field.name] === true}
                onCheckedChange={(checked) => set(field.name, checked === true)}
              />
              <span className="text-sm font-normal text-muted-foreground">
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
      <Button type="submit" className="w-fit">
        {submitLabel}
      </Button>
    </form>
  )
}

export { GenerativeForm }
export type { GenerativeField }
