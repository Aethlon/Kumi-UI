import type * as React from "react"

/** One open file in a {@link CodeTabs} strip. */
export interface CodeTabFile {
  /** Stable id used for selection and close callbacks. */
  id: string
  /** File name shown on the tab, e.g. `theme.ts`. */
  label: string
  /** Optional language hint, announced with the tab label. */
  language?: string
  /** Show the unsaved-changes dot. */
  dirty?: boolean
  /** Show the close button. Defaults to `true` when `onClose` is set. */
  closable?: boolean
  disabled?: boolean
}

export interface CodeTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Open files, in display order. */
  files: CodeTabFile[]
  /** Controlled active file id. */
  value?: string
  /** Initial active file id when uncontrolled. */
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Called when a tab's close button is pressed. The parent owns removal. */
  onClose?: (id: string) => void
  /** Accessible name for the tablist. */
  ariaLabel?: string
}
