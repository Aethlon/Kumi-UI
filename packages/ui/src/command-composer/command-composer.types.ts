import type * as React from "react"

export interface CommandComposerCommand {
  id: string
  label: string
  description?: string
  /** Text appended to the draft instead of the default `/label `. */
  insert?: string
}

export interface CommandComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; picked commands are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Commands offered in the searchable list. */
  commands?: CommandComposerCommand[]
  /** Called with the picked command. */
  onCommandSelect?: (command: CommandComposerCommand) => void
  disabled?: boolean
}
