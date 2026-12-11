# CTA Block

A matte call-to-action band: centered heading, one supporting line, a primary `Button` action, and a quieter secondary ghost action on a tonal surface with a hairline top. No gradient or aurora fill.

## When to use

- Use it as the closing band of a page or section, or as a conversion prompt inside a generated layout.
- Use `surface="tonal"` for a subtle `bg-muted/40` wash, or `surface="flat"` to keep the page canvas with only the hairline top.
- Do not use it for inline form errors or repeated in-page nudges — reach for `Banner` or `EmptyState` for those.

## Usage

```tsx
import { CtaBlock } from "@kumi/ui/cta-block"

<CtaBlock
  eyebrow="START IN MINUTES"
  title="Ship your next agent workflow today"
  description="One supporting line that explains the payoff."
  primaryLabel="Get started"
  onPrimaryClick={() => {}}
  secondaryLabel="Talk to sales"
  secondaryHref="/contact"
  meta="NO CREDIT CARD REQUIRED"
/>
```

Pass `primaryHref` / `secondaryHref` to render the action as an anchor instead of a button. Omit a label to omit that action.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — (required) | Centered heading, rendered as `<h2>` and used as the section label |
| `description` | `ReactNode` | — | Supporting line below the heading |
| `eyebrow` | `ReactNode` | — | Dotmatrix meta line above the heading |
| `meta` | `ReactNode` | — | Dotmatrix footnote below the actions |
| `surface` | `"flat" \| "tonal"` | `"tonal"` | `tonal` = `bg-muted/40`; `flat` = transparent canvas |
| `primaryLabel` | `string` | — | Primary CTA label (composes `Button`, `size="lg"`) |
| `primaryHref` | `string` | — | Renders the primary CTA as an anchor |
| `onPrimaryClick` | `MouseEventHandler<HTMLButtonElement>` | — | Primary CTA click handler (button form) |
| `secondaryLabel` | `string` | — | Secondary ghost action label |
| `secondaryHref` | `string` | — | Renders the secondary action as an anchor |
| `onSecondaryClick` | `MouseEventHandler<HTMLButtonElement>` | — | Secondary click handler (button form) |
| `disabled` | `boolean` | `false` | Disables both actions; href actions lose their link and leave the tab order |
| `children` | `ReactNode` | — | Extra content between the supporting line and the actions |
| `className` | `string` | — | Merged after the variant classes |

## Variants

- `surface="tonal"` (default): `bg-muted/40` wash under the hairline top (`border-t border-border/35`).
- `surface="flat"`: transparent background; only the hairline top separates the band.

## Accessibility

- The band is a `<section>` labelled by its `<h2>` heading (`aria-labelledby`), so assistive tech announces it as a named region.
- Actions are real buttons or anchors with the library focus ring (`focus-visible:ring-3 focus-visible:ring-ring/50`) inherited from `Button`; both are keyboard operable in tab order.
- The eyebrow and meta lines are plain text in the `font-dotmatrix` face — keep them short and non-essential, never the sole carrier of meaning.
- Color-motion transitions collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`), and the layout stacks actions full-width below `sm`, so it stays usable at 390px.

## Motion & touch

- Surface changes tween with an eased color transition; the meta line re-pops briefly when its counts change. Actions carry press feedback and grow to 44px targets on coarse pointers, and everything collapses under `prefers-reduced-motion`.
- `disabled` now also disables the href form: the anchor loses its `href`, gains `aria-disabled`, and leaves the tab order instead of staying clickable.
- The example autoplays the surface every ~2.6s, pauses on hover/focus, hands over permanently on interaction (including Customize changes), and stays static under reduced motion.

## Do / Don't

- Do keep the heading to one short sentence and the supporting line to one or two lines.
- Do give the primary CTA a verb-led label and at most one secondary ghost link.
- Don't add gradient, aurora, or glass fills — the surface stays matte and tonal.
- Don't nest cards or extra panels inside the band; use `children` only for a single inline element if needed.
