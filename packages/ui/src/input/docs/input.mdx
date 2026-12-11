import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"

# Input

Input is the single-line text field in Kumi. It is a borderless, filled matte surface: a soft muted fill lifts on hover and focus, the caret carries the brand hue, and on focus a brand wash sweeps across the field under a thin brand-tinted ring. There is no visible border box, so fields read as quiet surfaces rather than outlined boxes.

Pair Input with a `Label` above it and a muted helper line below when the value needs explaining. It forwards every native input attribute, so `type`, `placeholder`, `disabled`, and validation attributes behave exactly as they do on a plain `<input>`.

## Installation

```bash
npx shadcn@latest add @kumi/input
```

## Usage

```tsx
import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"

<div className="grid max-w-sm gap-2">
  <Label htmlFor="callsign">Callsign</Label>
  <Input id="callsign" placeholder="AETHLON-02" />
</div>
```

<div className="mt-6 grid max-w-sm gap-5">
  <div className="grid gap-2"><Label htmlFor="mdx-input-name">Callsign</Label><Input id="mdx-input-name" placeholder="AETHLON-02" /></div>
  <div className="grid gap-2"><Label htmlFor="mdx-input-search">Search relays</Label><Input id="mdx-input-search" type="search" placeholder="Search by name or id…" /></div>
  <div className="grid gap-2"><Label htmlFor="mdx-input-disabled">Disabled field</Label><Input id="mdx-input-disabled" disabled placeholder="Unavailable" /></div>
</div>

A typed or formatted value belongs in the data face, not in the field itself. Keep the placeholder a short example of the expected value, and put units outside the input.

## API

- `type` — native input type such as `text`, `search`, `email`, `password`, `number`, or `file`. Defaults to the browser default.
- `placeholder` — quiet example text shown before typing. It is never a substitute for a label.
- `disabled` — disables the field, mutes it, and blocks interaction via `disabled:pointer-events-none disabled:opacity-50`.
- `aria-invalid` — set `aria-invalid={true}` to switch the focus ring to the destructive tint and cancel the brand wash, signalling an invalid value.
- `id` and `htmlFor` — give the field an `id` and point its `Label` at it so assistive tech announces the field name.
- `className` — additional classes merged onto the root `<input>`. Prefer layout classes on a wrapper, not on the field.
- Native input props — all standard attributes such as `value`, `defaultValue`, `onChange`, `onFocus`, `name`, `autoComplete`, and `readOnly` are forwarded to the underlying element.

## Accessibility notes

- Always pair Input with a visible `Label` linked via `htmlFor`/`id`, or an `aria-label` when no label is visible. A placeholder alone is not an accessible name.
- Describe errors and hints with `aria-describedby` pointing at the helper text, and set `aria-invalid` when the value is invalid so the state is announced, not only coloured.
- The focus ring is always visible on `focus-visible` — never remove it. Disabled fields are removed from the tab order by the native `disabled` attribute.
- For file inputs, the native file button inherits the quiet type styling; still label the field and describe accepted formats in helper text.

## Motion notes

- On focus, a brand-to-sky gradient sweeps in via `background-size` over `var(--duration-layout)` with `var(--ease-smooth)`, while the caret and placeholder shift colour on the same eased tween.
- Hover lifts the fill from `bg-muted/40` to `bg-muted/60`; the transition is a 250ms `ease-snappy` background tween, no scale or spring.
- Invalid fields suppress the sweep and show a steady destructive ring instead, so validation state does not animate on every keystroke.
- All motion collapses under the global `prefers-reduced-motion` block in `index.css`.

## When to use / When not to use

**Use Input when** the user types a short single-line value: a name, a search query, a callsign, a token, or a filter. It is the default field for forms, search bars, and inline edits.

**Do not use Input when** the value comes from a fixed set of options — use Select instead. For multi-line text use Textarea, and for a yes/no choice use a switch or checkbox, not a typed value.

## Interaction

- The field is a 44px touch target on touch screens (\min-h-11\, relaxing to \sm:min-h-9\ on larger screens), lifts on hover, and on \ocus-visible\ shows a ring (ing-3 ring-ring/50\, destructive tint when \ria-invalid\) over its hairline halo — all on 200ms \--ease-snappy\/\--ease-smooth\ tweens that collapse under reduced motion.
- The example autoplays the callsign value cycling every 2.6s (playground controls stay docked below the stage), pausing on hover/focus and handing over permanently on interaction.
