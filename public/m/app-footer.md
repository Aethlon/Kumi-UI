# App Footer

The application-level footer: brand, status, link columns, and a copyright/version row. Render once per app shell.

## Installation

```tsx
import { AppFooter } from "@kumi/ui/app-footer"
```

## Usage

```tsx
<AppFooter brand="Kumi" copyright="Copyright 2026 Aethlon" version="v0.1.0">
  <nav>...</nav>
</AppFooter>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | ReactNode | - | Wordmark / product name slot |
| `description` | ReactNode | - | Line under the brand |
| `status` | ReactNode | - | Status pills/chips opposite the brand |
| `copyright` | ReactNode | - | Bottom-row legal line |
| `version` | string | - | Dotmatrix version, e.g. `v0.1.0` |
| `navLabel` | string | `"Footer"` | Accessible name for the link-column `<nav>` |
| `surface` | `"default" \| "muted" \| "borderless"` | `"default"` | Band surface |
| `size` | `"sm" \| "md"` | `"md"` | Padding scale |
| `children` | ReactNode | - | Link columns inside the footer nav |

## A11y

- Landmark `<footer>`; link groups sit in a labelled `<nav>`.
- Columns stack on a 390px viewport (single column) and widen at sm/lg.

## Motion

- The status slot collapses inline (`grid-template-rows: 1fr → 0fr` + opacity over 200ms `--ease-snappy`) when `status` is removed, instead of snapping out; `data-empty` reflects the state.
- Footer links tween color over 150ms and grow to 44px rows on coarse pointers.
- The living example autoplays the status on/off cycle every ~2.6s: it pauses on hover/focus, hands over permanently on the first interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do keep status to one live signal (e.g. a single health pill).
- Don't duplicate this footer inside pages; use Page Footer there.
