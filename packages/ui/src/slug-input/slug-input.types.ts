import type * as React from "react"

/** Props for Slug input. See ./slug-input.tsx for behaviour notes. */
export interface SlugInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue"> {
  /** Controlled slug text. Prefer `onValueChange` (already slugified). */
  value?: string | null
  /** Initial slug when uncontrolled. */
  defaultValue?: string | null
  /** Source text (e.g. a title) slugified automatically until the user edits manually. */
  source?: string
  /** Static prefix shown before the editable slug, e.g. "/blog/". */
  prefix?: string
  /** Fires on every keystroke with the slugified value. */
  onValueChange?: (value: string) => void

  /** Visible label linked to the control with `htmlFor`. */
  label?: string
  /** Helper text rendered below the field and referenced by `aria-describedby`. */
  hint?: string
  /** Controlled error. When set it wins over built-in validation and sets `aria-invalid`. */
  error?: string
  /** Extra classes merged onto the underlying input element. */
  inputClassName?: string
  ref?: React.Ref<HTMLInputElement>
}
