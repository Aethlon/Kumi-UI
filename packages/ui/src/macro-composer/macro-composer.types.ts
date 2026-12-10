import type * as React from "react"

export interface MacroComposerMacro {
  id: string
  label: string
  description?: string
  steps: string[]
}

export interface MacroComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; run macros are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Starting macros; users can add more from the inline form. */
  macros?: MacroComposerMacro[]
  /** Called with the macro each time it runs. */
  onMacroRun?: (macro: MacroComposerMacro) => void
  disabled?: boolean
}
