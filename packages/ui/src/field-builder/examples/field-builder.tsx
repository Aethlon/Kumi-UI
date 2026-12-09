import { useState } from "react"

import { FieldBuilder, type FieldConfig } from "@kumi/ui/field-builder"

export default function FieldBuilderDemo() {
  const [config, setConfig] = useState<FieldConfig>({
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    required: true,
    disabled: false,
    options: ["Work", "Personal"],
  })

  return (
    <div className="w-full min-w-0">
      <FieldBuilder value={config} onChange={setConfig} />
      <p aria-live="polite" className="mt-3 font-dotmatrix text-xs text-muted-foreground">
        TYPE {config.type.toUpperCase()} · {config.required ? "REQUIRED" : "OPTIONAL"} · {config.options.length}{" "}
        OPTIONS
      </p>
    </div>
  )
}

export function FieldBuilderExample() {
  return <FieldBuilderDemo />
}
