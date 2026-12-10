# CommentBox

CommentBox is the comment composer: a labelled multiline field in a matte shell with a dotmatrix counter/hint line and Cancel/Submit actions. Posting is **Ctrl/Cmd+Enter** — plain Enter stays a newline, the inverse of the chat composers.

## When to use

- Thread replies, review comments, and feedback drafts where multiline writing matters and accidental sends are costly.

## When not to use

- Chat threads (Enter-to-send) — use ChatInput or MessageInput. Agent prompts — use PromptBar. Generic drafts without cancel — use a ComposerBar composition.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled draft |
| `onSubmit` | `(value: string) => void` | — | Trimmed comment on Ctrl/Cmd+Enter or button |
| `onCancel` | `() => void` | — | Renders Cancel; clears the draft |
| `label` | `string` | `"Comment"` | Screen-reader label + `aria-label` |
| `submitLabel` / `cancelLabel` | `string` | `"Comment"` / `"Cancel"` | Button text |
| `maxLength` | `number` | — | Caps input; dotmatrix counter replaces the hint |
| `rows` | `number` | `3` | Initial textarea rows |
| `variant` | `default \| flush \| inline` | `default` | Card, docked thread edge, or borderless |

## Accessibility

A screen-reader-only label is linked to the textarea. Ctrl/Cmd+Enter submits outside IME composition; submit is disabled while the draft is empty. The counter is muted dotmatrix text and turns destructive at the cap; it is a polite live region with `data-state="full"` at the limit, and the root exposes `data-state="empty" | "ready"`.

## Motion

Shell focus ring uses the smooth ease (200ms); counter color transitions use the snappy ease (150ms, `motion-reduce` collapsed). The field scrolls inside itself (`overscroll-contain`). The example cycles draft lengths every 2.8s so the counter walks from comfortable to near-limit, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion. No springs.
