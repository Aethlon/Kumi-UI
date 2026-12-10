import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormSection } from "@kumi/ui/form-section"

export function FormSectionExample() {
  const [company, setCompany] = React.useState("")
  const [role, setRole] = React.useState("")

  const complete = company.trim().length > 0 && role.trim().length > 0

  return (
    <div className="grid w-full max-w-xl gap-4">
      <FormSection
        title="Work details"
        description="Shown on invoices and team invites."
        meta={
          <Badge variant={complete ? "default" : "outline"}>
            <span className="font-dotmatrix">{complete ? "COMPLETE" : "IN PROGRESS"}</span>
          </Badge>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <FieldLabel htmlFor="form-section-company" required>
              Company
            </FieldLabel>
            <Input
              id="form-section-company"
              value={company}
              aria-required
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <FieldLabel htmlFor="form-section-role" required>
              Your role
            </FieldLabel>
            <Input
              id="form-section-role"
              value={role}
              aria-required
              onChange={(event) => setRole(event.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!company && !role}
            onClick={() => {
              setCompany("")
              setRole("")
            }}
          >
            Reset section
          </Button>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {company.trim() ? "1" : "0"} + {role.trim() ? "1" : "0"} / 2 fields
          </span>
        </div>
      </FormSection>
    </div>
  )
}

export default FormSectionExample
