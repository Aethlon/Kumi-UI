import * as React from "react"
import { AiFormBuilder } from "@kumi/ui/ai-form-builder"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  disabled: boolean
}

export function AiFormBuilderExample() {
  const v = useDemoValues<Values>("ai-form-builder")
  const [summary, setSummary] = React.useState("3 fields active · click Generate fields or submit preview")

  return (
    <div className="grid w-full min-w-0 max-w-3xl gap-3">
      <AiFormBuilder
        title="Onboarding waitlist form"
        description="Add inputs from the left palette, auto-generate suggested fields, and test live submission."
        variant={v.variant}
        disabled={v.disabled}
        initialFields={[
          { kind: "text", label: "Workspace name", placeholder: "Aethlon" },
          { kind: "email", label: "Work email", placeholder: "ops@aethlon.xyz" },
          { kind: "select", label: "Team size", options: ["1–10", "11–50", "50+"] },
        ]}
        onFieldsChange={(fields) =>
          setSummary(`${fields.length} ${fields.length === 1 ? "field" : "fields"}: ${fields.map((f) => f.label).join(", ")}`)
        }
        onSubmit={(values) => setSummary(`Submitted payload: ${JSON.stringify(values)}`)}
      />
      <p
        aria-live="polite"
        className="truncate font-dotmatrix text-xs text-muted-foreground"
      >
        {summary.toUpperCase()}
      </p>
    </div>
  )
}

export default AiFormBuilderExample
