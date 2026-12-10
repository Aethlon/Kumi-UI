import type * as React from "react"

export interface SlashComposerCommand {
  id: string
  /** Command name shown after the slash, without the slash itself. */
  label: string
  description?: string
  /** Text inserted in place of the typed `/query` token. */
  insert: string
}

export interface SlashComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; slash insertions land here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Commands offered when the user types `/`. */
  commands?: SlashComposerCommand[]
  /** Called with the picked command. */
  onCommandSelect?: (command: SlashComposerCommand) => void
  disabled?: boolean
}
