import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormActions } from "@kumi/ui/form-actions"

export function FormActionsExample() {
  const [values, setValues] = React.useState({ name: "", email: "" })
  const [saved, setSaved] = React.useState(false)

  const filled = [values.name, values.email].filter((value) => value.trim().length > 0).length
  const remaining = 2 - filled

  return (
    <form
      className="grid w-full max-w-md gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(filled === 2)
      }}
    >
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-actions-name" required>
          Name
        </FieldLabel>
        <Input
          id="form-actions-name"
          value={values.name}
          onChange={(event) => {
            setValues((v) => ({ ...v, name: event.target.value }))
            setSaved(false)
          }}
        />
      </div>
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-actions-email" required>
          Email
        </FieldLabel>
        <Input
          id="form-actions-email"
          type="email"
          value={values.email}
          onChange={(event) => {
            setValues((v) => ({ ...v, email: event.target.value }))
            setSaved(false)
          }}
        />
      </div>
      <FormActions
        align="between"
        status={
          saved ? (
            <span className="text-rx-emerald">Saved.</span>
          ) : (
            <span className="font-dotmatrix text-xs">
              {remaining === 0 ? "READY" : `${remaining} FIELD${remaining === 1 ? "" : "S"} REMAINING`}
            </span>
          )
        }
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setValues({ name: "", email: "" })
            setSaved(false)
          }}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={filled < 2}>
          Save changes
        </Button>
      </FormActions>
    </form>
  )
}

export default FormActionsExample
