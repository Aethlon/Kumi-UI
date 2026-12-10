import type * as React from "react"

export type HtmlEditorView = "code" | "preview"

export interface HtmlEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled HTML source. */
  value?: string
  /** Initial HTML source for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Controlled pane: code source or sandboxed preview. */
  view?: HtmlEditorView
  /** Initial pane for uncontrolled use. */
  defaultView?: HtmlEditorView
  onViewChange?: (view: HtmlEditorView) => void
  placeholder?: string
  rows?: number
  disabled?: boolean
}
