import type * as React from "react"

export type SchemaFieldType = "string" | "number" | "boolean" | "enum"

export interface SchemaField {
  /** Stable row identity; used as the React key when the schema is reordered. */
  id: string
  /** Field name shown in the readout. Blank names fall back to `field_<n>`. */
  name: string
  type: SchemaFieldType
  required: boolean
}

export interface SchemaBuilderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Controlled field list. Pair with `onChange` to own the schema. */
  value?: SchemaField[]
  /** Uncontrolled initial field list. */
  defaultValue?: SchemaField[]
  /** Called with the next field list after every edit (add, remove, reorder, rename). */
  onChange?: (fields: SchemaField[]) => void
  /** Disables every row control and the add-field button. */
  disabled?: boolean
  /** Label for the add-field button. */
  addLabel?: string
  /** Message shown when the schema has no fields. */
  emptyLabel?: string
}

export const DEFAULT_SCHEMA_FIELDS: SchemaField[] = [
  { id: "title", name: "title", type: "string", required: true },
  { id: "score", name: "score", type: "number", required: false },
  { id: "status", name: "status", type: "enum", required: true },
]
