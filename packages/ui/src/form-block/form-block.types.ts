import type * as React from "react"

/** Values handed to `onSubmitSuccess` after the email passes validation. */
export interface FormBlockValues {
  /** Trimmed name value; present only when the name field is shown and filled. */
  name?: string
  /** Trimmed, validated email address. */
  email: string
}

export interface FormBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  /** Small status `Badge` above the heading. Pass `null` to hide it. */
  badgeLabel?: React.ReactNode
  /** Centered heading. Rendered as an `<h2>` and used as the section label. */
  title: React.ReactNode
  /** Supporting line below the heading. */
  description?: React.ReactNode
  /** Dotmatrix footnote below the form (e.g. "No spam · Unsubscribe anytime"). */
  meta?: React.ReactNode
  /** Show an optional name field above the email field. */
  showNameField?: boolean
  /** Label for the optional name field. */
  nameLabel?: string
  /** Placeholder for the optional name field. */
  namePlaceholder?: string
  /** Label for the email field. */
  emailLabel?: string
  /** Placeholder for the email field. */
  emailPlaceholder?: string
  /** Submit button label. */
  submitLabel?: string
  /** Helper text under the email field, replaced by the error text on failure. */
  hint?: React.ReactNode
  /** Message shown in the success state. */
  successMessage?: React.ReactNode
  /** Initial name value; also the value restored by the success-state reset. */
  defaultName?: string
  /** Initial email value; also the value restored by the success-state reset. */
  defaultEmail?: string
  /**
   * Custom email validator. Return an error string to fail, or
   * `null`/`undefined` to fall back to the built-in check. When it returns a
   * string, that string becomes the error text.
   */
  validateEmail?: (email: string) => string | null | undefined
  /** Fired once with the trimmed values when validation passes. */
  onSubmitSuccess?: (values: FormBlockValues) => void
  /** Disables the name/email inputs and the submit button. */
  disabled?: boolean
  /** Extra content rendered between the supporting line and the form. */
  children?: React.ReactNode
}
