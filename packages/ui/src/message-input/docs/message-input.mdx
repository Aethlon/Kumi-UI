# MessageInput

MessageInput is the lean single-line direct-message field: the shipped Input inside a compact bar with leading icon actions and a trailing send button. Enter submits (form semantics, IME-guarded); empty messages never submit.

## Differentiation

- **MessageInput vs ChatInput** — ChatInput grows multiple lines and carries an attachment tray/mic. MessageInput is one line, DM-pane sized.
- **MessageInput vs InputBar** — InputBar is generic entry (search, quick-add) with leading/trailing slots. MessageInput is conversational: `Message` labelling, send-first trailing cluster.

## When to use

- DM panes, reply strips, and compact chat headers where one line is enough.

## When not to use

- Long-form or attachment-heavy threads (ChatInput), agent prompts (PromptBar), comments (CommentBox).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled text |
| `onSubmit` | `(value: string) => void` | — | Trimmed message on Enter/send |
| `label` | `string` | `"Message"` | Screen-reader label + `aria-label` |
| `leadingActions` / `trailingActions` | `ReactNode` | — | Icon actions inside the bar |
| `showSend` | `boolean` | `true` | Send button visibility |
| `variant` | `default \| minimal` | `default` | Bar shell, or borderless row |
| `size` | `sm \| md` | `md` | Bar density |

## Accessibility

A screen-reader-only label is linked to the input; the send button is labelled `Send message` and disabled while empty. IME composition Enter is guarded at the keydown level so form submission cannot fire mid-conversion.

## Motion

Shell shadow transitions use the smooth ease (200ms). The form marks `data-state="empty|filled"` as you type, the field and send control keep 44px targets on phones (`max-sm:min-h-11`, `max-sm:size-11`) and press with the eased scale. No springs; every transition collapses under `prefers-reduced-motion`.
