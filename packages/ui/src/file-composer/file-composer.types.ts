import type { Attachment } from "../attachment-tray/attachment-tray"

export interface FileComposerPayload {
  text: string
  files: Attachment[]
}

export interface FileComposerProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  /** Controlled files; omit for internal state seeded by `defaultFiles`. */
  files?: Attachment[]
  defaultFiles?: Attachment[]
  /** Candidate files the attach button cycles through when uncontrolled. */
  filePool?: Attachment[]
  onValueChange?: (value: string) => void
  onFilesChange?: (files: Attachment[]) => void
  /** Fires with browser File objects on drag-drop onto the composer. */
  onFilesDropped?: (files: File[]) => void
  /** Fires with prompt text and current files. */
  onSubmit?: (payload: FileComposerPayload) => void
  className?: string
  id?: string
}
