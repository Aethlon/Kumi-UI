import * as React from "react"

import { ParameterInput, type ParameterDefinition } from "@kumi/ui/parameter-input"
import { Button } from "@kumi/ui/button"

const DEFINITIONS: ParameterDefinition[] = [
  { name: "model", label: "Model", type: "string", required: true, placeholder: "kumi-1", description: "Model identifier sent with the run." },
  { name: "temperature", label: "Temperature", type: "number", placeholder: "0.7" },
  { name: "stream", label: "Stream tokens", type: "boolean", defaultValue: "true" },
  {
    name: "reasoning",
    label: "Reasoning",
    type: "select",
    options: [{ value: "fast", label: "Fast" }, { value: "deep", label: "Deep" }],
  },
]

export default function ParameterInputDemo() {
  const [value, setValue] = React.useState<Record<string, string>>({ model: "kumi-1" })
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <ParameterInput label="Run parameters" parameters={DEFINITIONS} value={value} onValueChange={setValue} disabled={disabled} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable parameters" : "Disable parameters"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setValue({ model: "kumi-1", stream: "true" })}>
          Reset values
        </Button>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-words whitespace-pre-wrap text-muted-foreground">
        {JSON.stringify(value, null, 2)}
      </pre>
    </div>
  )
}
