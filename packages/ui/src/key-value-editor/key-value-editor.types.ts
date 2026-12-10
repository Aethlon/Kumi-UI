import type * as React from "react"

export interface KeyValueEntry {
  /** Stable row identity. Generated rows keep it across edits. */
  id?: string
  key: string
  value: string
}

export interface KeyValueEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled entries, one row per pair. */
  value?: KeyValueEntry[]
  /** Initial entries for uncontrolled use. */
  defaultValue?: KeyValueEntry[]
  onValueChange?: (entries: KeyValueEntry[]) => void
  keyPlaceholder?: string
  valuePlaceholder?: string
  addLabel?: string
  disabled?: boolean
}
