# Merge Controls

Merge button with a simple strategy options menu (merge commit / squash / rebase) and an explicit blocked reason when the PR cannot merge yet.

## When to use

- Use it as the merge action surface on a pull request page once reviews and checks are visible elsewhere.
- Do not use it to collect a verdict (use Code Review Bar) or summarise the request (use Merge Request Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Merge pull request"` | Card title |
| `canMerge` | `boolean` | — | Whether merging is currently allowed |
| `blockedReason` | `string` | generic copy | Reason shown while `canMerge` is false |
| `checksLabel` | `string` | — | Checks summary in dotmatrix |
| `onMerge` | `(strategy: MergeStrategy) => void` | — | Called with the selected strategy |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

`MergeStrategy` is `"merge-commit" \| "squash" \| "rebase"`.

## Variants

- `variant="plain"` drops the card chrome so the controls can sit inside another surface.
- `size` adjusts density only; menu semantics are identical at every size.

## Accessibility

- The options toggle uses `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`; options are `menuitemradio` with `aria-checked`. `Escape` and an outside press close the menu.
- Menu highlights use `data-highlighted:` (plus `:hover` and a focus equivalent) per the Base UI contract, with eased snappy transitions; items are at least 44px tall on touch screens.
- When blocked, both buttons disable and the reason is announced via `role="status"` (amber dot, printed words, muted text); the selected strategy is always printed as text and pops when it changes.
- The panel is capped to the viewport width so it stays usable at 390px, and it animates on `data-open`/`data-closed` (scale-and-settle in with `--ease-spring`, faster `--ease-exit` out) while staying mounted but `inert` when closed, so the exit tween finishes before it leaves interaction.

## Do / Don't

- Do set `canMerge` from real branch rules (checks, approvals, conflicts) — this component only renders the state.
- Don't hide the blocked reason; reviewers need to know what is missing.
