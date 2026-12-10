import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FieldError } from "@kumi/ui/field-error"

export function FieldErrorExample() {
  const [value, setValue] = React.useState("")
  const [touched, setTouched] = React.useState(false)

  const error =
    touched && value.length > 0 && !value.includes("@")
      ? "Enter a valid email address (it needs an @)."
      : touched && value.length === 0
        ? "Email is required."
        : null

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="field-error-email" required>
          Email address
        </FieldLabel>
        <Input
          id="field-error-email"
          type="email"
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "field-error-email-error" : undefined}
          placeholder="you@example.com"
          onChange={(event) => setValue(event.target.value)}
          onBlur={() => setTouched(true)}
        />
        <FieldError id={error ? "field-error-email-error" : undefined}>{error}</FieldError>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => setTouched(true)}>
          Validate
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => {
            setValue("")
            setTouched(false)
          }}
        >
          Clear
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          aria-invalid={error ? "true" : "—"}
        </span>
      </div>
    </div>
  )
}

export default FieldErrorExample
