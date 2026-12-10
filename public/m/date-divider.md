# Date Divider

Centered day label on hairline rules, inserted between messages from
different days. Formatting is the caller's job — pass `"Today"`,
`"Yesterday"`, or a localized date string.

## When to use

- At each day boundary inside a message thread.
- In place of raw timestamps floating over the thread.

Do not use for unread splits — use New Messages Divider there.

## Installation

```bash
npx shadcn@latest add @kumi/date-divider
```

## Usage

```tsx
import { DateDivider } from "@kumi/ui/date-divider"

<DateDivider date="Yesterday" />
<DateDivider date="Today" />
<DateDivider label="Tue, Jun 9" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `date` | `string` | — | Pre-formatted day label. |
| `label` | `string` | — | Overrides `date` when provided. |
| `variant` | `default \| quiet` | `default` | Pill surface: muted fill or bare text. |
| `size` | `sm \| md` | `md` | Pill padding and text size. |
| `children` | `ReactNode` | — | Overrides both `label` and `date`. |

## Accessibility

Rendered as `role="separator"` with the label as its `aria-label`. The
hairlines and calendar glyph are `aria-hidden`. It takes no focus.

## Do / Don't

- Do format dates in the parent with your locale, then pass a string.
- Don't pass ISO strings like `2026-06-10` to the pill — format first.
- Don't duplicate a divider when two messages share a day.
