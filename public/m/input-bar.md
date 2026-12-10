# InputBar

InputBar is a single-line entry bar built on the shipped Input: a matte hairline shell with leading/trailing slots, form semantics (Enter submits), and an optional trailing send button. The `search` variant seeds a search glyph, `type="search"`, and a `Search…` placeholder.

## When to use

- Search/filter rows, quick-add/tag entry, and other one-line submissions.

## When not to use

- Conversation threads — use ChatInput (multiline, attachments) or MessageInput (DM single-line). Agent prompts — use PromptBar. Comments — use CommentBox.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled text |
| `onSubmit` | `(value: string) => void` | — | Trimmed text on Enter/send; clears after |
| `label` | `string` | `"Input"` | Screen-reader label + `aria-label` |
| `leading` / `trailing` | `ReactNode` | search icon in `search` | Slot content inside the bar |
| `showSubmit` | `boolean` | `onSubmit` present | Trailing SendButton visibility |
| `type` | `text \| search \| email \| url \| tel` | `text` (`search` in variant) | Native input type |
| `variant` | `default \| search \| inline` | `default` | Shell / borderless row |
| `size` | `sm \| md \| lg` | `md` | Bar padding and field height |

## Accessibility

A screen-reader-only label is linked to the input. Form submission is guarded during IME composition so Enter cannot submit mid-conversion. Send is disabled while the field is empty.

## Motion

- Shell shadow/background transitions use the smooth ease (200ms); the field and send control press with the standard eased scale.
- On touch screens the field and send button keep 44px targets (`max-sm:min-h-11`, `max-sm:size-11`) while desktop density stays compact.
- No spring physics; every transition collapses under `prefers-reduced-motion`.
