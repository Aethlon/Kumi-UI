import type * as React from "react"

export interface MentionComposerPerson {
  id: string
  label: string
  detail?: string
}

export interface MentionComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; mentions are inserted here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** People offered when the user types `@`. */
  people?: MentionComposerPerson[]
  /** Called with the picked person. */
  onMentionSelect?: (person: MentionComposerPerson) => void
  disabled?: boolean
}
