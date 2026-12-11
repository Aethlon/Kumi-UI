# Merge Request Card

Merge request summary card with title and number, author avatar, source → target branch chips, status pill, and a checks/approvals footer.

## When to use

- Use it to summarise one pull/merge request in lists, dashboards, and review queues.
- Do not use it for review verdicts (use Review Card) or merge actions (use Merge Controls).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Request title |
| `number` | `number` | — | Request number, shown as `#<number>` |
| `authorName` | `string` | — | Author display name |
| `authorInitials` | `string` | derived | Avatar fallback initials |
| `sourceBranch` | `string` | — | Source branch chip |
| `targetBranch` | `string` | — | Target branch chip |
| `status` | `"open" \| "draft" \| "merged" \| "closed"` | `"open"` | Request state |
| `checksPassed` / `checksTotal` | `number` | — | Checks summary in the footer |
| `approvalsLabel` | `string` | — | Approval summary, e.g. `"2 approvals"` |
| `updatedLabel` | `string` | — | Human updated label, e.g. `"2h ago"` |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the card can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Status is carried by pill text plus colour; author initials are decorative (`aria-hidden` avatar) because the name is printed beside them.
- Branch chips truncate on narrow screens instead of overflowing at 390px.
- Branch names use `font-dotmatrix`; check counts use tabular numbers.
- No nested interactive elements — wrap the card in a link only if the whole card is the target.

## Motion

- The status pill pops when the status changes, and the checks bar grows from zero once on mount (≤300ms) then tweens its width with value changes (`--ease-smooth`); branch chips truncate (`min-w-0`) instead of overflowing at 390px. Reduced motion renders the final widths instantly.

## Do / Don't

- Do pass `checksPassed`/`checksTotal` together so the footer tone (emerald when all pass, amber otherwise) is meaningful.
- Don't duplicate the status pill elsewhere on the same card.
