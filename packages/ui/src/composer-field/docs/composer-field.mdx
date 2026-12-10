# ComposerField

ComposerField is the generic auto-growing textarea for message drafting. It tracks its line count (exposed as `data-lines`), submits on Enter, reserves Shift+Enter for a newline, and guards IME composition. Use it inside a ComposerBar, or standalone with the `boxed` variant.

## When to use

- Generic chat/message drafting where Enter-to-send is the contract.
- Inside ComposerBar shells, where `bare` styling blends into the card.

## When not to use

- Agent prompts — use PromptField, which carries prompt labelling, a streaming state that blocks submit, and prompt placeholder defaults.
- Comments — use CommentBox (Ctrl+Enter to post, cancel affordance).
- Single-line entry — use InputBar or MessageInput.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `""` | Controlled / uncontrolled text |
| `onValueChange` | `(value: string) => void` | — | Every edit; `""` after submit |
| `onSubmit` | `(value: string) => void` | — | Trimmed text on Enter |
| `label` | `string` | `"Message"` | Screen-reader-only label + `aria-label` |
| `maxLength` | `number` | — | Caps input; shows a dotmatrix counter |
| `maxRows` | `number` | `8` | Growth cap before internal scroll |
| `enterToSend` | `boolean` | `true` | Disable for multiline-first surfaces |
| `variant` | `bare \| boxed` | `bare` | Transparent in-shell, or shipped Textarea surface |
| `size` | `sm \| md \| lg` | `md` | Field padding/text size |

## Accessibility

A screen-reader-only `<label>` is linked to the textarea, and the same text is the `aria-label`. Enter submits only outside an IME composition; Shift+Enter always inserts a newline. The counter is plain text — announce limits in surrounding copy if they matter.

## Motion

Background/color transitions use the snappy ease (150ms). Growth is instant (`field-sizing-content`), no spring.
