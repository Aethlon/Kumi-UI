export type FormPreviewFieldType =
  | "text"
  | "email"
  | "number"
  | "select"
  | "toggle"
  | "textarea"

export type FormPreviewFieldOption =
  | string
  | { value: string; label: string }

/** One schema field rendered by {@link FormPreview}. */
export interface FormPreviewField {
  /** Stable key for the field; also seeds the control id. */
  id: string
  label: string
  type: FormPreviewFieldType
  required?: boolean
  placeholder?: string
  /** Options for `select` fields — plain strings or `{ value, label }`. */
  options?: FormPreviewFieldOption[]
}

export type FormPreviewValues = Record<string, string | boolean>

export interface FormPreviewProps {
  /** Schema fields, rendered top to bottom as labeled controls. */
  fields: FormPreviewField[]
  title?: string
  description?: string
  submitLabel?: string
  resetLabel?: string
  /** Starting values keyed by field id; toggles take booleans. */
  initialValues?: FormPreviewValues
  disabled?: boolean
  className?: string
  /** Called with the collected values after a valid submit. */
  onSubmit?: (values: FormPreviewValues) => void
  /** Called after the form resets to its initial values. */
  onReset?: () => void
}
