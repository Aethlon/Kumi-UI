# Style Card

A visual style preset card for generative tools: a swatch strip built from semantic token hues, the style name and descriptor, a truncated mono prompt snippet, and an apply/select button with a brand ring when the preset is active.

## Installation

```bash
npx shadcn@latest add @kumi/style-card
```

## Usage

```tsx
import { StyleCard } from "@kumi/ui/style-card"

<StyleCard
  name="Cinematic"
  descriptor="Moody shadows, teal grade and soft halation."
  badge="Popular"
  swatches={["cyan", "violet", "brand", "amber"]}
  prompt="cinematic lighting, teal-and-orange grade, film grain"
  meta="16:9"
  selected={applied === "cinematic"}
  onSelectedChange={(selected) => setApplied(selected ? "cinematic" : null)}
/>
```

Swatches accept token names (`"sky"`, `"emerald"`, `"amber"`, `"rose"`, `"violet"`, `"cyan"`, `"orange"`, `"brand"`, `"primary"`, `"muted"`) or `{ token, label }` objects. The strip uses semantic/`--rx-*` utilities only — never raw hex — so it follows dark and light themes automatically. When `swatches` is omitted, a default brand-led strip is shown.

The copy-prompt button writes the full `prompt` (not the truncated display) with `navigator.clipboard`, falling back to a textarea copy in non-secure contexts, then flips its label to "Copied" for 1.6s.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | string | — | Style preset name (required). |
| `descriptor` | string | — | One-line descriptor under the name, clamped to two lines. |
| `badge` | string | — | Small dotmatrix label next to the name, e.g. `Popular`. |
| `swatches` | `StyleSwatchInput[]` | brand-led strip | Token names or `{ token, label }` entries for the strip. |
| `prompt` | string | — | Prompt text, shown truncated in mono and copied verbatim. |
| `selected` | boolean | — | Controlled selected state; shows the brand ring. |
| `defaultSelected` | boolean | `false` | Initial state when uncontrolled. |
| `onSelectedChange` | `(selected: boolean) => void` | — | Called when the apply button toggles. |
| `onCopyPrompt` | `(prompt: string) => void` | — | Called after the copy button runs. |
| `applyLabel` / `selectedLabel` | string | `Apply` / `Applied` | Apply-button labels. |
| `disabled` | boolean | `false` | Disables apply and copy actions. |
| `meta` | string | — | Dotmatrix meta text beside the apply button, e.g. `16:9`. |
| `variant` | `default \| quiet` | `default` | Card surface. `quiet` uses a muted matte fill. |
| `size` | `sm \| md` | `md` | Card padding and gap scale. |
| `className` | string | — | Merged after the component classes. |

## Accessibility

- The apply button is a real `Button` with `aria-pressed`, so selection state is announced and fully keyboard operable; it keeps the standard visible focus ring.
- Selected state is never conveyed by colour alone: the button label flips to `Applied` (with a check icon) and the card gains `data-selected`.
- The swatch strip is a single `role="img"` whose label lists each hue by name, so meaning is not carried by colour alone.
- The prompt is readable in full via its `title` and is copied in full; the copy button uses an explicit `aria-label` and an `aria-live` "Copied" confirmation.
- Border/ring transitions use the snappy ease and collapse under `prefers-reduced-motion`.

## When to use

- Picking one visual preset for an image or video generation run.
- Browsing a gallery of prompt styles where the palette and prompt matter at a glance.

## When not to use

- Colour picking individual values — use a colour picker and pass the result in.
- Long prompt editing — this card shows and copies a snippet; edit prompts in a composer.
