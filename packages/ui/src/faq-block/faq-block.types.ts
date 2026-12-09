import type * as React from "react"

export interface FaqBlockItem {
  /** Stable id of the item; also the value reported in the open state. */
  id: string
  /** Question rendered on the trigger button. */
  question: React.ReactNode
  /** Answer rendered inside the disclosure panel. */
  answer: React.ReactNode
  /** Disables this item only. */
  disabled?: boolean
}

export type FaqBlockMode = "single" | "multiple"

export interface FaqBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** FAQ entries, rendered in order. Defaults to an empty state. */
  items?: readonly FaqBlockItem[]
  /** Small dotmatrix eyebrow above the heading. */
  eyebrow?: React.ReactNode
  /** Section heading. Pass `null` to render no heading. */
  title?: React.ReactNode
  /** Supporting copy under the heading. */
  description?: React.ReactNode
  /**
   * Open behaviour: `"single"` keeps at most one answer open,
   * `"multiple"` lets any number stay open.
   * @default "single"
   */
  mode?: FaqBlockMode
  /** Controlled ids of the open items. */
  value?: string[]
  /** Uncontrolled ids open on first render. */
  defaultValue?: string[]
  /** Called with the next open ids whenever an item is toggled. */
  onValueChange?: (value: string[]) => void
  /** Disables every item. */
  disabled?: boolean
  /** Dotmatrix question counter in the header. @default true */
  showCount?: boolean
  /** Content rendered below the list, e.g. a support link or button. */
  footer?: React.ReactNode
  /** Message shown when `items` is empty. */
  emptyMessage?: React.ReactNode
}
