# @kumi/tokens

Kumi design tokens, split from the former monolithic `src/styles/system02.css`
(now a thin bridge that imports this package's `src/index.css`).

## Layering rules (one direction of dependency)

```
primitives  (--s02-* raw values, theme-independent)
    ↓
semantics   (--background, --brand, ... theme-aware contract, dark is :root)
    ↓
themes      (light: .light / [data-theme="light"] remaps semantics only;
             dark: [data-stage-theme="dark"] scoped stage; basecolor: scoped
             [data-basecolor] generator overrides)
    ↓
system      (radius, spacing, easing, durations — imported after themes,
             matching the original SYSTEM :root block's cascade position)
    ↓
Tailwind bridge (@custom-variant + @theme inline; only semantics become
             utilities — primitives stay unregistered, no `bg-abyss`)
    ↓
components  (consume semantics + system tokens and Tailwind utilities only)
```

Rules:

- Components consume **layer 2 (semantics) and layer 3 (system) only** — never
  a `--s02-*` primitive, never a hex value, never a Tailwind palette utility.
- Dark is the default theme (`:root` in `semantic/*.css`). Light
  (`themes/light.css`) overrides **semantics only**.
- Exactly one brand hue (`--brand`, calm teal), fixed in both themes.
- The aurora is the only gradient; it lives in `utilities.css`.
- Motion tokens are eased tweens only; choreography/utilities that were
  interleaved in the original file live in `base.css`, `utilities.css`,
  `motion/choreography.css` and `themes/basecolor.css` so nothing was lost
  in the split. Import order in `src/index.css` preserves the original
  cascade (e.g. dark elevation shadows in `primitives/radius.css` sit after
  the light block, exactly as the original SYSTEM block did).

## Usage

```css
@import "tailwindcss";            /* app entry owns this, never tokens */
@import "@kumi/tokens/index.css"; /* or ./tailwind.css for the bridge only */
```

In this repo (Stage 1, relative imports — no workspace/tsconfig alias yet):

```css
@import "../../packages/tokens/src/index.css";
```

## Files

| Path | Contents |
| --- | --- |
| `src/primitives/colors.css` | `--s02-*` neutral/brand/aurora/reactive ramps |
| `src/primitives/typography.css` | Mono stack marker (system mono, no webfont) |
| `src/primitives/spacing.css` | `--space-*` scale + layout measures |
| `src/primitives/radius.css` | `--radius` + dark `--shadow-*` elevation |
| `src/semantic/{surfaces,foregrounds,borders,states}.css` | Dark `:root` semantics, grouped |
| `src/themes/light.css` | `.light` semantic overrides + light elevation |
| `src/themes/dark.css` | `[data-stage-theme="dark"]` scoped dark |
| `src/themes/basecolor.css` | `[data-basecolor]` scoped generator overrides |
| `src/motion/{easing,durations}.css` | `--ease-*` / `--duration-*` tokens |
| `src/motion/choreography.css` | `s02-*` motion utilities/keyframes, reduced-motion guard |
| `src/tailwind.css` | `@custom-variant light` + `@theme inline` bridge |
| `src/base.css` | `@layer base` + mobile/touch safeguards |
| `src/utilities.css` | grain/faces/brand/aurora utilities, `text-micro`, site-life |
| `src/index.css` | Ordered imports of the above (no `tailwindcss` import) |
