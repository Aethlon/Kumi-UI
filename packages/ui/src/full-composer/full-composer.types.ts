import type { Attachment } from "../attachment-tray/attachment-tray"
import type { AgentMode } from "../agent-mode-selector/agent-mode-selector"

export interface FullComposerPayload {
  text: string
  mode: AgentMode
  attachments: Attachment[]
}

export interface FullComposerProps {
  /** Header title. Defaults to "New prompt". */
  title?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  streaming?: boolean
  maxLength?: number
  mode?: AgentMode
  defaultMode?: AgentMode
  /** Controlled attachments; omit for internal state seeded by `defaultAttachments`. */
  attachments?: Attachment[]
  defaultAttachments?: Attachment[]
  /** Candidate files the attach button cycles through. */
  attachPool?: Attachment[]
  onValueChange?: (value: string) => void
  onModeChange?: (mode: AgentMode) => void
  onAttachmentsChange?: (attachments: Attachment[]) => void
  /** Fires with text, mode and current attachments. */
  onSubmit?: (payload: FullComposerPayload) => void
  onStop?: () => void
  className?: string
  id?: string
}
