import * as React from "react"

import { At } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { InputPrefix } from "@kumi/ui/input-prefix"

export function InputPrefixExample() {
  const [mode, setMode] = React.useState<"handle" | "amount">("handle")
  const [value, setValue] = React.useState("")

  const parsed = Number.parseFloat(value.replace(/[^0-9.]/g, ""))
  const total = mode === "amount" && Number.isFinite(parsed) ? parsed * 1.2 : null

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="input-prefix-value" required>
          {mode === "handle" ? "Handle" : "Budget"}
        </FieldLabel>
        <InputPrefix
          size={mode === "amount" ? "lg" : "default"}
          prefix={
            mode === "handle" ? (
              <At size={16} weight="light" aria-hidden="true" />
            ) : (
              <span className="font-dotmatrix">USD</span>
            )
          }
        >
          <Input
            id="input-prefix-value"
            value={value}
            inputMode={mode === "amount" ? "decimal" : undefined}
            placeholder={mode === "handle" ? "ada" : "1200"}
            onChange={(event) => setValue(event.target.value)}
          />
        </InputPrefix>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {total !== null ? `WITH FEES: $${total.toFixed(2)}` : `${value.length} CHARS`}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={mode === "handle" ? "default" : "outline"} onClick={() => setMode("handle")}>
          @ handle
        </Button>
        <Button type="button" size="sm" variant={mode === "amount" ? "default" : "outline"} onClick={() => setMode("amount")}>
          USD amount
        </Button>
      </div>
    </div>
  )
}

export default InputPrefixExample
