import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldError } from "@kumi/ui/field-error"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormSummary, type FormSummaryItem } from "@kumi/ui/form-summary"

export function FormSummaryExample() {
  const [values, setValues] = React.useState({ name: "", email: "", password: "" })
  const [submitted, setSubmitted] = React.useState(false)

  const items: FormSummaryItem[] = []
  if (!values.name.trim()) items.push({ label: "Name", message: "is required", fieldId: "form-summary-name" })
  if (!values.email.includes("@")) items.push({ label: "Email address", message: "needs an @", fieldId: "form-summary-email" })
  if (values.password.length < 8) items.push({ label: "Password", message: "needs at least 8 characters", fieldId: "form-summary-password" })

  const visibleItems = submitted ? items : []

  return (
    <form
      className="grid w-full max-w-md gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <FormSummary items={visibleItems} />
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-summary-name" required>
          Name
        </FieldLabel>
        <Input
          id="form-summary-name"
          value={values.name}
          aria-invalid={submitted && !values.name.trim() ? true : undefined}
          onChange={(event) => setValues((v) => ({ ...v, name: event.target.value }))}
        />
        <FieldError>{submitted && !values.name.trim() ? "Name is required." : null}</FieldError>
      </div>
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-summary-email" required>
          Email address
        </FieldLabel>
        <Input
          id="form-summary-email"
          type="email"
          value={values.email}
          aria-invalid={submitted && !values.email.includes("@") ? true : undefined}
          onChange={(event) => setValues((v) => ({ ...v, email: event.target.value }))}
        />
        <FieldError>{submitted && !values.email.includes("@") ? "Enter a valid email address." : null}</FieldError>
      </div>
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-summary-password" required>
          Password
        </FieldLabel>
        <Input
          id="form-summary-password"
          type="password"
          value={values.password}
          aria-invalid={submitted && values.password.length < 8 ? true : undefined}
          onChange={(event) => setValues((v) => ({ ...v, password: event.target.value }))}
        />
        <FieldError>
          {submitted && values.password.length < 8 ? "Use at least 8 characters." : null}
        </FieldError>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit">Create account</Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {submitted ? `${items.length} PROBLEM${items.length === 1 ? "" : "S"}` : "NOT SUBMITTED YET"}
        </span>
      </div>
    </form>
  )
}

export default FormSummaryExample
