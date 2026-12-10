import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormRow } from "@kumi/ui/form-row"

export function FormRowExample() {
  const [columns, setColumns] = React.useState<"two" | "three">("two")
  const [values, setValues] = React.useState({ first: "", last: "", city: "" })

  const filled = [values.first, values.last, values.city].filter(Boolean).length

  return (
    <div className="grid w-full max-w-2xl gap-3">
      <FormRow columns={columns}>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="form-row-first" required>
            First name
          </FieldLabel>
          <Input
            id="form-row-first"
            value={values.first}
            onChange={(event) => setValues((v) => ({ ...v, first: event.target.value }))}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="form-row-last" required>
            Last name
          </FieldLabel>
          <Input
            id="form-row-last"
            value={values.last}
            onChange={(event) => setValues((v) => ({ ...v, last: event.target.value }))}
          />
        </div>
        {columns === "three" ? (
          <div className="grid gap-1.5">
            <FieldLabel htmlFor="form-row-city" optional>
              City
            </FieldLabel>
            <Input
              id="form-row-city"
              value={values.city}
              onChange={(event) => setValues((v) => ({ ...v, city: event.target.value }))}
            />
          </div>
        ) : null}
      </FormRow>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={columns === "two" ? "default" : "outline"} onClick={() => setColumns("two")}>
          Two columns
        </Button>
        <Button type="button" size="sm" variant={columns === "three" ? "default" : "outline"} onClick={() => setColumns("three")}>
          Three columns
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">{filled}/3 filled</span>
      </div>
    </div>
  )
}

export default FormRowExample
