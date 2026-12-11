# Block Builder

Page block builder with a left block palette, a canvas list of reorderable block rows, per-block visibility switches, and a desktop/mobile canvas preview. Blocks render as simple labeled tonal placeholders — the component does not import other block components.

## Installation

```bash
npx shadcn@latest add @kumi/block-builder
```

## Usage

```tsx
import { BlockBuilder } from "@kumi/ui/block-builder"

export default function BlockBuilderDemo() {
  return (
    <BlockBuilder
      title="Landing page"
      defaultBlocks={[
        { id: "hero-1", type: "hero", visible: true },
        { id: "features-1", type: "features", visible: true },
      ]}
    />
  )
}
```

Add blocks from the palette (`Hero`, `CTA`, `Features`, `Pricing`), reorder rows with the up/down buttons, toggle a block with its switch, or remove it. The `Desktop` / `Mobile` toggle eases the canvas `max-width` between the desktop and mobile previews.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Page blocks"` | Accessible builder label and heading text. |
| `blocks` | `BlockBuilderBlock[]` | — | Controlled blocks (`{ id, type, visible }`). |
| `defaultBlocks` | `BlockBuilderBlock[]` | hero + features | Initial blocks when uncontrolled. |
| `onBlocksChange` | `(blocks) => void` | — | Called after add, remove, reorder, or visibility changes. |
| `device` | `"desktop" \| "mobile"` | — | Controlled canvas device preview. |
| `defaultDevice` | `"desktop" \| "mobile"` | `"desktop"` | Initial device when uncontrolled. |
| `onDeviceChange` | `(device) => void` | — | Called when the device preview changes. |
| `variant` / `size` | cva props | `"default"` | Root surface variant and padding size (`plain`, `sm`). |
| `className` | string | — | Merged after the component classes. |

Block types are `"hero" | "cta" | "features" | "pricing"`. Native HTML attributes are forwarded to the root `<section>`.

## Variants

- Root: `variant` (`default`, `plain`), `size` (`default`, `sm`).
- Canvas: `device` (`desktop` — `max-w-2xl`, `mobile` — `max-w-[390px]`), eased with `transition-[max-width]`.
- Placeholder: `type` and `visible` tones/heights per block kind.

## Accessibility

- Icon-only controls (move, remove) carry explicit `aria-label`s; palette and device buttons use visible text with `aria-pressed` on the device toggle.
- Visibility switches are labeled per block (`Show Hero block`, …) and hidden blocks also get sr-only "(hidden)" text — state is never conveyed by color or opacity alone. An emerald dot marks visible blocks beside the printed label.
- Rows enter once as a staged list (`s02-list-in`, ≤300ms total) and tint on hover/focus-within; palette, device, move and remove targets are at least 44px tall.
- The block count is real dotmatrix text (`02 BLOCKS · 01 VISIBLE`), not position-only.
- Keyboard: `Tab` reaches every control; `Space`/`Enter` activates buttons and toggles switches via the Base UI primitives. Focus rings are visible and never removed.
- Motion: the canvas width eases with `--ease-smooth` and collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`).

## When to use

- Generative page assembly inside chat, where the user appends, reorders, and hides page sections before export.

## When not to use

- Rendering the final page itself — use the concrete hero/features/pricing/cta blocks for published output; `BlockBuilder` placeholders are editing surfaces, not page content.
- Drag-only workflows — reordering here is button-driven and keyboard accessible; the grip glyph is a visual handle indicator.

## Related

- [`flow-builder`](#/docs/flow-builder) — Flow builder
- [`canvas-frame`](#/docs/canvas-frame) — Canvas frame
