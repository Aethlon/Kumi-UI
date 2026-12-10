# ChatInput

ChatInput is the human-to-human chat composer: an auto-growing field, an attachment tray, attach/mic actions, and a keyboard-hint footer, assembled from the shipped Textarea, IconButton, SendButton, and AttachmentTray primitives. Enter sends; Shift+Enter inserts a newline.

## Differentiation

- **ChatInput vs PromptBar** — PromptBar instructs a streaming agent (send↔stop, mode slots). ChatInput is peer messaging: no streaming state, attachments and mic first-class.
- **ChatInput vs MessageInput** — MessageInput is the lean single-line DM field. ChatInput grows several lines and carries attachments.
- **ChatInput vs ComposerBar** — ComposerBar is the empty shell; ChatInput is the wired preset.

## When to use

- Thread/channel/message-pane composers anchored at the bottom of a conversation.

## When not to use

- Agent prompts (PromptBar), comments (CommentBox), or one-line entry (InputBar).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled draft |
| `onSubmit` | `(value: string) => void` | — | Trimmed message on Enter/send |
| `attachments` / `defaultAttachments` / `onAttachmentsChange` | `Attachment[]` | `[]` | Controlled or internal tray state |
| `onAttach` / `onMic` | `() => void` | — | Buttons render only when provided |
| `micPressed` / `onMicPressChange` | `boolean` / handler | internal | Mic toggle state |
| `maxLength` | `number` | — | Caps input; footer counter appears |
| `leftActions` / `footer` | `ReactNode` | — | Extra controls / footer override |
| `variant` | `default \| compact \| flush` | `default` | Card, dense, or docked pane edge |

## Accessibility

A screen-reader-only label is linked to the field; Enter submits outside IME composition. Attach/mic/send buttons carry shipped `aria-label`s (mic also `aria-pressed`). Send is disabled while the draft is empty.

## Motion

Shell focus ring uses the smooth ease; the attachment strip opens on an inline `grid-template-rows: 0fr → 1fr` + opacity tween (200ms, `--ease-smooth`) and attachment removal uses the tray's eased exit. The field scrolls inside itself (`overscroll-contain`), the shell pads for the bottom safe area, and reduced-motion preferences collapse these via the token layer. The example cycles draft, attachment and mic states every 2.6s, pausing on hover/focus and handing over permanently on first interaction.
