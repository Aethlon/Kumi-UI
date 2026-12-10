import * as React from "react"

import { VariableInput } from "@kumi/ui/variable-input"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function VariableInputDemo() {
  const [value, setValue] = React.useState("Hello {{user_name}}, your report for {{city}} is ready.")
  const [disabled, setDisabled] = React.useState(false)
  const tokens = [...new Set([...value.matchAll(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g)].map((m) => m[1]))]
  return (
    <div className="grid w-full max-w-lg gap-3">
      <VariableInput
        label="Message template"
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        variables={[
          { name: "user_name", label: "user_name", description: "Recipient name" },
          { name: "city", description: "Recipient city" },
          { name: "date", description: "Send date" },
        ]}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable editor" : "Disable editor"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setValue("")}>
          Clear text
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Tokens
          <Badge variant="secondary" className="font-dotmatrix">
            {tokens.length}
          </Badge>
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-words text-muted-foreground">
        {value || "— empty —"}
      </p>
    </div>
  )
}
