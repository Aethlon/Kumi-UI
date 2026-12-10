import type * as React from "react"

export type LinkComposerKind = "web" | "email" | "anchor"

export interface LinkComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; inserted links are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  defaultLinkText?: string
  defaultUrl?: string
  disabled?: boolean
}
