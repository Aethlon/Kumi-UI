import { Badge } from "@kumi/ui/badge"

# Badge

Badge is the small pill for status, counts, and short labels: ONLINE, MIRROR, 03 PENDING. It renders as a span by default with a quiet token-driven fill, and can render as an anchor when the label itself is the action.

Use Badge for glanceable state that sits next to a name, row, or title. For anything the user presses as a primary action, use Button instead — Badge is a label, not a control, unless you deliberately render it as a link.

## Installation

```bash
npx shadcn@latest add @kumi/badge
```

## Usage

```tsx
import { Badge } from "@kumi/ui/badge"

<Badge>ONLINE</Badge>
<Badge variant="secondary">MIRROR</Badge>
<Badge variant="outline">STANDBY</Badge>
<Badge variant="destructive">OFFLINE</Badge>
<Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>
<Badge render={<a href="/runs/42" />} variant="link">View run 42</Badge>
```

<div className="mt-6 flex flex-wrap items-center gap-2">
  <Badge>ONLINE</Badge>
  <Badge variant="secondary">MIRROR</Badge>
  <Badge variant="outline">STANDBY</Badge>
  <Badge variant="destructive">OFFLINE</Badge>
  <Badge variant="ghost">GHOST</Badge>
  <Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>
  <Badge render={<a href="/runs/42" />} variant="link">View run 42</Badge>
</div>

## API

- `variant` — visual tone: `default`, `secondary`, `destructive`, `outline`, `ghost`, or `link`. Defaults to `default`.
- `render` — Base UI render prop. Pass an anchor or button element to make the badge itself interactive; children still render inside it.
- `className` — additional classes merged onto the root. The live treatment is `bg-brand/10 font-dotmatrix text-brand` — a 10% brand tint is the loudest the accent gets.
- `badgeVariants` — the exported variant styles, if you need the same look on a custom element.
- Native span props — `id`, `title`, and ARIA attributes forward to the underlying element.

## Accessibility

- Badge has no role of its own. When it conveys status, the text is the status: write ONLINE, not a colored dot with a tooltip, so screen readers announce the same thing sighted users see.
- Do not encode meaning in color alone. `destructive` is monochrome muted in Kumi — the word carries the signal, the variant only sets the tone.
- Interactive badges (rendered as a link) keep the visible focus ring. Keep link text meaningful out of context — "View run 42" beats "Open".

## Motion

- Variant changes transition background and color over 200ms with the snappy ease.
- The `link` variant nudges up 1px on hover, and pressing a linked badge scales it down slightly — the same press physics as quiet text buttons.
- All badge motion collapses under the global `prefers-reduced-motion` rules.

## When to use

- Status next to a name, row, or card title: ONLINE, PAUSED, FAILED.
- Small counts and tags in lists and tables, in the data face when numeric.
- A quiet link-styled label when the badge itself navigates.

## When not to use

- Primary actions and form submission — that is Button territory.
- Long sentences or instructions — Badge is one or two words.
- The only signal for an error or deadline — pair state text with copy, not tint alone.

## Micro-interactions

- Interactive badges (rendered as an anchor or button): press scale(0.98), 150ms snappy (120ms for `link`), and a 44px minimum height on touch widths.
- Variant changes transition background, border and color over 150ms.
- Plain span badges stay labels - no press behaviour is invented for non-interactive content. All motion collapses under `prefers-reduced-motion`.