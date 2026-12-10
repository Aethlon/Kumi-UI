export type NoteVisibility = "internal" | "team"

export interface NoteComposerPayload {
  text: string
  visibility: NoteVisibility
}

export interface NoteComposerProps {
  value?: string
  defaultValue?: string
  defaultVisibility?: NoteVisibility
  placeholder?: string
  disabled?: boolean
  onValueChange?: (value: string) => void
  onVisibilityChange?: (visibility: NoteVisibility) => void
  /** Fires with the note text and chosen visibility. */
  onSubmit?: (payload: NoteComposerPayload) => void
  className?: string
  id?: string
}
