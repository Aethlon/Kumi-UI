import * as React from "react"

import { TemplatePicker } from "@kumi/ui/template-picker"

export function TemplatePickerExample() {
  const [selectedId, setSelectedId] = React.useState("release")
  const [used, setUsed] = React.useState("")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <TemplatePicker
        label="Start from a template"
        value={selectedId}
        onValueChange={setSelectedId}
        onTemplateSelect={(template) => setUsed(`Used: ${template.title}`)}
      />
      {used ? (
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {used}
        </p>
      ) : null}
      <TemplatePicker label="Disabled" disabled />
    </div>
  )
}

export default TemplatePickerExample
