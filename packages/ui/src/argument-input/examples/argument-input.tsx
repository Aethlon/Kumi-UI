import * as React from "react"

import { ArgumentInput } from "@kumi/ui/argument-input"
import { Button } from "@kumi/ui/button"

export default function ArgumentInputDemo() {
  const [args, setArgs] = React.useState<string[]>(["report.json", "json", "2"])
  const [disabled, setDisabled] = React.useState(false)
  const command = ["summarize", ...args.filter((arg) => arg.trim() !== "")].join(" ")
  return (
    <div className="grid w-full max-w-lg gap-3">
      <ArgumentInput
        label="Tool arguments"
        definitions={[
          { label: "Input file", required: true, placeholder: "report.json" },
          { label: "Format", type: "select", options: ["json", "text", "markdown"] },
          { label: "Max items", type: "number", placeholder: "2" },
        ]}
        value={args}
        onValueChange={setArgs}
        disabled={disabled}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable arguments" : "Disable arguments"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setArgs(["report.json", "json", "2"])}>
          Reset arguments
        </Button>
      </div>
      <p className="rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-all text-muted-foreground">
        {command}
      </p>
    </div>
  )
}
