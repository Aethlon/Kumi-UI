import * as React from "react"

import { SchemaBuilder, type SchemaField } from "@kumi/ui/schema-builder"

const INITIAL_FIELDS: SchemaField[] = [
  { id: "title", name: "title", type: "string", required: true },
  { id: "score", name: "score", type: "number", required: false },
  { id: "active", name: "active", type: "boolean", required: false },
  { id: "status", name: "status", type: "enum", required: true },
]

function SchemaBuilderExample() {
  const [fields, setFields] = React.useState<SchemaField[]>(INITIAL_FIELDS)
  const required = fields.filter((field) => field.required).length

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <SchemaBuilder value={fields} onChange={setFields} />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
        FIELDS / {fields.length} · REQUIRED / {required}
      </p>
    </div>
  )
}

function SchemaBuilderEmptyExample() {
  return (
    <div className="flex w-full max-w-md min-w-0">
      <SchemaBuilder value={[]} disabled />
    </div>
  )
}

export { SchemaBuilderExample, SchemaBuilderEmptyExample }
export default SchemaBuilderExample
