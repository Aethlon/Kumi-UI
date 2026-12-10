import { Button } from "@kumi/ui/button"

# Button

The Button is the primary action control in Kumi. It wraps the Base UI button primitive with token-driven variants, eased press physics, and a visible focus ring, so every call to action in an Kumi surface behaves and reads the same way.

Reach for Button whenever a surface needs a single clear action: submitting a form, confirming a dialog, or moving a workflow forward. For quieter, non-committal actions use the ghost or link variants instead, and reserve the default variant for the one primary action on a screen.

## Installation

```bash
npx shadcn@latest add @kumi/button
```

## Usage

```tsx
import { Button } from "@kumi/ui/button"

<Button>Deploy</Button>
<Button variant="secondary">Schedule</Button>
<Button variant="outline">Export</Button>
```

<div className="mt-6 flex flex-wrap items-center gap-2">
  <Button>Deploy</Button>
  <Button variant="secondary">Schedule</Button>
  <Button variant="outline">Export</Button>
  <Button variant="ghost">Dismiss</Button>
</div>

## API

- `variant` — visual style: `default`, `secondary`, `outline`, `ghost`, `destructive`, or `link`. Defaults to `default`.
- `size` — control height: `default`, `xs`, `sm`, `lg`, `icon`, `icon-sm`, `icon-xs`, or `icon-lg`. Icon sizes expect a single icon as the child.
- `disabled` — disables the button and mutes it visually. Disabled buttons do not fire click handlers.
- `className` — additional classes merged onto the root element. Prefer variants and sizes over custom classes.
- Native button props — all standard button attributes such as `onClick`, `type`, and `aria-label` are forwarded to the underlying element.

## Motion and touch

- Hover lifts `1.5%`, press settles to `0.985` over 200ms with `--ease-snappy`; the focus ring is `focus-visible:ring-3 focus-visible:ring-ring/50`.
- On coarse pointers every button grows to a 44px-tall target (`pointer-coarse:min-h-11`), and icon sizes grow to 44px wide (`pointer-coarse:min-w-11`) without changing their desktop geometry.
- Disabled buttons never scale on hover or press, and all transitions collapse under `prefers-reduced-motion`.
