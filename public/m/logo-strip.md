# Logo Strip

A row of logo tiles under a dotmatrix caption — data-driven via `logos` or
declarative via `LogoStripItem` children. Tiles without a `mark` fall back to
initials derived from the name.

## When to use

- Use it for social-proof rows under a hero or above a footer.
- Do not use it for navigation; tiles are not links unless you pass
  `onSelect` (or compose `LogoStripItem` inside your own anchor).

## Install

```tsx
import { LogoStrip, LogoStripItem } from "@kumi/ui/logo-strip"
```

## Usage

```tsx
<LogoStrip
  label="Trusted by operators at"
  logos={[{ id: "aethlon", name: "Aethlon", mark: <Globe size={16} weight="light" /> }]}
  onSelect={setSelectedId}
  selectedId={selectedId}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Dotmatrix caption; also the section `aria-label` |
| `logos` | `LogoStripEntry[]` | — | `{ id, name, mark? }` entries |
| `selectedId` / `onSelect` | `string \| null` / `(id) => void` | — | Selection makes tiles buttons |
| `variant` | `"default" \| "quiet" \| "framed"` | `"default"` | Band and tile chrome |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Band padding |

`LogoStripItem` takes `name`, optional `mark`, `active`, and forwards button
props (`onClick`, `aria-pressed` is managed for you).

## Accessibility

Static tiles are plain text. Interactive tiles are buttons with
`aria-pressed` and an accessible name equal to the logo name. Marks are
decorative (`aria-hidden` icons) — the name always carries the meaning.

## Do / Don't

- Do keep names short; tiles truncate at 390px.
- Don't use colour-only logos; the tile must read in muted monochrome.
