import type * as React from "react"

export interface FormSummaryItem {
  /** Stable key for the item. Falls back to the field id or index. */
  id?: string
  /** Field name shown in the list, e.g. "Email address". */
  label: string
  /** Failing rule shown after the label. */
  message?: string
  /** `id` of the field to focus when the item is activated. */
  fieldId?: string
}

export interface FormSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Validation problems to list. Renders nothing when empty and no children are given. */
  items?: FormSummaryItem[]
  /** Summary heading. Defaults to a count-aware message. */
  title?: React.ReactNode
  /** Called when an item is activated; the field is focused first when `fieldId` is set. */
  onItemSelect?: (item: FormSummaryItem) => void
  /** Custom list content, rendered instead of the item list when provided. */
  children?: React.ReactNode
}
