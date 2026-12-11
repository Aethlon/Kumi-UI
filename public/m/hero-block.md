# Hero Block

Flat matte landing hero section: eyebrow badge, large display heading with one italic accent word, subcopy, dual CTAs composed from `Button`, and a mono meta line. No gradients, no aurora — semantic tokens and a `/35` hairline only.

## Installation

```bash
npx shadcn@latest add @kumi/hero-block
```

## Usage

```tsx
import { HeroBlock } from "@kumi/ui/hero-block"

export function Demo() {
  return (
    <HeroBlock
      align="center"
      eyebrow="Generative · Landing hero"
      heading="Interfaces engineered for autonomous systems."
      accentWord="autonomous"
      description="Subcopy in muted foreground, normal weight."
      primaryAction={{ label: "Get started", onClick: () => {} }}
      secondaryAction={{ label: "Read the docs", href: "/docs" }}
      meta="MIT open source · Base UI primitives"
    />
  )
}
```

When `heading` is a plain string, the first occurrence of `accentWord` is wrapped in `font-emphasis`. Pass a `ReactNode` heading to control markup yourself (apply `font-emphasis` to the accent span).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"left" \| "center"` | `"center"` | Horizontal alignment of every row (cva variant). |
| `eyebrow` | `ReactNode` | — | Label rendered in an outline `Badge` with a status dot. |
| `heading` | `ReactNode` | `"Interfaces engineered for autonomous systems."` | Display heading (`h1`, semibold). |
| `accentWord` | `string` | `"autonomous"` | Word emphasized in a string `heading`. |
| `emphasizeAccent` | `boolean` | `true` | Toggle the `font-emphasis` span on `accentWord`. |
| `description` | `ReactNode` | Default subcopy | Muted subcopy paragraph. Pass `null` to hide. |
| `primaryAction` | `HeroBlockAction \| null` | `{ label: "Get started" }` | Primary `Button` (default variant, ArrowRight icon). Pass `null` to hide. |
| `secondaryAction` | `HeroBlockAction \| null` | `{ label: "Read the docs" }` | Secondary `Button` (`secondary` variant). Pass `null` to hide. |
| `meta` | `ReactNode` | — | Mono line (`font-dotmatrix`) under the CTAs. |
| `children` | `ReactNode` | — | Extra content between CTAs and meta. |
| `className` | `string` | — | Merged after the component classes. |

`HeroBlockAction` fields: `label`, `href` (renders an anchor via `Button` `render`), `onClick`, `icon` (pass `null` for none), `disabled`, `ariaLabel`.

## Variants

- `align="center"` (default): centered eyebrow, heading, subcopy, CTAs and meta.
- `align="left"`: start-aligned rows for documentation-style heroes.

## Accessibility

- Semantic `<section>` with a single `<h1>` heading; eyebrow dot is `aria-hidden`.
- CTAs are real `Button`s (or anchors via `href`) with visible `focus-visible` rings and full keyboard activation (`Enter` / `Space`).
- Mobile (390px): rows stack and CTAs become full-width (`w-full sm:w-auto`, `min-h-11` touch targets).
- Motion is an eased `s02-reveal` entrance only; `prefers-reduced-motion` collapses it globally via tokens.

## When to use

- The top section of a landing or product page.
- A composed hero without building eyebrow/heading/CTA rows by hand.

## When not to use

- Inline page banners or card headers — use `Banner` or `Card`.
- Heroes needing media, carousels or interactive stages below the fold — compose a custom section around `HeroBlock`.

## Motion & examples

- The hero reveals once on mount (reduced motion collapses to the end state); CTAs are 44px targets with press polish, including on mobile where they stack full-width.
- The example cycles alignment/accent scenes every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Do / Don't

- Do emphasize at most one or two accent words.
- Don't use `font-bold` or gradient text on the heading — matte tokens only.
- Don't put more than one `HeroBlock` (one `h1`) on a page.
