import type * as React from "react"

export interface SnippetPickerSnippet {
  id: string
  title: string
  content: string
  language?: string
  shortcut?: string
}

export interface SnippetPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the picker. */
  label?: string
  /** Controlled selected snippet id. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Controlled draft text; "Insert" appends the selected snippet here. */
  draftValue?: string
  defaultDraftValue?: string
  onDraftValueChange?: (value: string) => void
  snippets?: SnippetPickerSnippet[]
  /** Called with the snippet when it is inserted. */
  onSnippetInsert?: (snippet: SnippetPickerSnippet) => void
  disabled?: boolean
}
