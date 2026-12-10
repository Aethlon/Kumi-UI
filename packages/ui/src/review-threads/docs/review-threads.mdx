# Review Threads

Review thread list with file/line anchors, reply counts, and resolve/reopen toggles. Resolved threads dim and gain a "Resolved" pill; the header tallies open vs resolved.

## When to use

- Use it for inline review conversations on a pull request, especially when resolve state matters.
- Do not use it for verdicts (use Review Card) or general chat (use Comment Thread Pro).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Review threads"` | List title |
| `threads` | `{ id: string; authorName: string; authorInitials?: string; file?: string; line?: number; body: string; resolved: boolean; repliesCount?: number }[]` | — | Threads; seeds internal resolve state |
| `onToggleResolve` | `(id: string, resolved: boolean) => void` | — | Called after a toggle updates local state |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the list can sit inside another surface.
- `size` adjusts density only; toggle semantics are identical at every size.

## Accessibility

- Resolve controls are real buttons with `aria-pressed` and a label naming the action and author ("Resolve thread by Priya Nair").
- File anchors render as text (`src/cart.ts:142`); resolved state is stated by pill text, not dimming alone.
- Focus rings are visible (`focus-visible:ring-ring/50`); toggles respond with an eased press under the snappy token.
- Reply counts use `font-dotmatrix` with tabular numbers.

## Do / Don't

- Do wire `onToggleResolve` to persist state server-side; the local toggle is immediate for responsiveness.
- Don't convey resolved state by opacity alone — the pill always restates it.
