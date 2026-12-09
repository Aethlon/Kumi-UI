import type * as React from "react"

/** Field kinds offered by the palette and rendered in the live preview. */
export type AiFormBuilderFieldKind = "text" | "email" | "number" | "select" | "toggle"

/** A field description without an id — used for initial and suggested fields. */
export interface AiFormBuilderFieldDraft {
  kind: AiFormBuilderFieldKind
  label: string
  placeholder?: string
  /** Options for `select` fields. */
  options?: readonly string[]
}

/** A field held in builder state, with a stable id for keys and values. */
export interface AiFormBuilderField extends AiFormBuilderFieldDraft {
  id: string
}

export interface AiFormBuilderProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "children" | "defaultValue" | "onSubmit"
> {
  /** Form title shown in the header. */
  title?: string
  /** Optional supporting copy under the title. */
  description?: string
  /** Fields seeded into internal state. Defaults to a single text field. */
  initialFields?: readonly AiFormBuilderFieldDraft[]
  /** Fields appended by the generate button. Defaults to a contact-form set. */
  suggestedFields?: readonly AiFormBuilderFieldDraft[]
  /** Label for the prompt-to-generate button. */
  generateLabel?: string
  /** Label for the preview submit button. */
  submitLabel?: string
  /** Disables the palette, generate button, remove buttons, and preview controls. */
  disabled?: boolean
  /** Called with the next field list after add, remove, or generate. */
  onFieldsChange?: (fields: AiFormBuilderField[]) => void
  /** Called with preview values (keyed by field id) when the preview form submits. */
  onSubmit?: (values: Record<string, string | boolean>) => void
}
