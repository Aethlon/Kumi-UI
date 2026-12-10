import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { RequiredMark } from "@kumi/ui/required-mark"

export function RequiredMarkExample() {
  const [required, setRequired] = React.useState(true)
  const [value, setValue] = React.useState("")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="required-mark-email" required={required}>
          Email address
        </FieldLabel>
        <Input
          id="required-mark-email"
          type="email"
          value={value}
          aria-required={required}
          placeholder="you@example.com"
          onChange={(event) => setValue(event.target.value)}
        />
        <p className="font-dotmatrix text-xs text-muted-foreground">
          aria-required={String(required)} · value={value.length} chars
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-normal text-muted-foreground">Standalone:</span>
        <span className="text-sm font-normal text-foreground">
          Work email <RequiredMark />
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setRequired((current) => !current)}
        >
          {required ? "Make optional" : "Make required"}
        </Button>
      </div>
    </div>
  )
}

export default RequiredMarkExample
