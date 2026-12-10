export type DraftSaveState = "idle" | "saving" | "saved"

export interface DraftComposerPayload {
  title: string
  body: string
}

export interface DraftComposerProps {
  defaultTitle?: string
  defaultBody?: string
  /** Debounce in ms before the autosave state settles. Defaults to 700. */
  autosaveMs?: number
  placeholder?: string
  disabled?: boolean
  /** Fires when the status moves between idle, saving and saved. */
  onSaveStateChange?: (state: DraftSaveState) => void
  /** Fires on Save draft with trimmed title/body. */
  onSave?: (payload: DraftComposerPayload) => void
  /** Fires on Discard, after fields are cleared. */
  onDiscard?: () => void
  className?: string
  id?: string
}
