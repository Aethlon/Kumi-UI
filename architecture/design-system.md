# Design system contract

Canonical token and value rules for the monorepo. Visual rationale lives in
[`../DESIGN-GUIDE.md`](../DESIGN-GUIDE.md); this file is the enforceable
contract. Token sources live in `packages/tokens/` (today:
`packages/tokens/src/`).

## Token layering

Dependencies flow one way: primitives → semantics → themes/system.
Components consume **only** the semantic and system layers.

| Layer | Prefix / home | Theme-aware? | Consumer rule |
| --- | --- | --- | --- |
| Primitives | `--s02-*` raw values | No — fixed across themes | Never referenced by components |
| Semantics | shadcn contract + Kumi extensions (`--brand`, `--chart-*`, `rx-*`) | Yes | The only color tokens components may use |
| System | radius, elevation shadows, easing, durations | Partly | Use via the tokens/utilities that wrap them |

## Themes and brand

| Aspect | Rule |
| --- | --- |
| Themes | Exactly two: dark (default, `:root`) and light (`.light` override) |
| Brand hue | Exactly one solid hue: teal `--brand`, identical in both themes |
| Accent picker | None. No accent API on `ThemeProvider`/`useTheme`, ever |
| Brand usage | Live/agentic emphasis, active states, chart highlight, `bg-brand/10` badge tints — never button fills, large surfaces, headline text, or navigation states |
| Gradient | The aurora wash is the only gradient; backgrounds and hero accent words only — never buttons, cards, or surfaces |

## Density modes (future)

`compact` / `default` / `comfortable` are documented future modes, not
implemented behavior. Until an RFC lands them:

| Item | Contract now |
| --- | --- |
| Mode switch | Reserved: `data-density` attribute + `--density-*` tokens in `tokens` |
| Components | Must not hardcode spacing that would block density later; use the spacing scale below |
| Themes | Density never changes color semantics; it scales spacing/controls only |

## Spacing

Pointer: [`../docs/SPACING-SYSTEM.md`](../docs/SPACING-SYSTEM.md) is canonical
(8px base unit, 4px half-step, 2px hairline offsets; no arbitrary values).

## Typography

| Token / utility | Use |
| --- | --- |
| Inter (`--font-sans`) | Language: body, labels, headings |
| OpenMono (`--font-dotmatrix`, `--font-mono`) | Data: IDs, timestamps, counters, coordinates, kbd |
| `font-normal` (400) | All body, labels, muted copy — the default |
| `font-semibold` (600) | Display and section headings only |
| `font-bold` | Forbidden, everywhere |
| `text-micro` | Labels: mono, uppercase, wide tracking, muted |
| `font-emphasis` | Italic accent word(s) in display headings only |
| Rem scale | All sizes are rem; raising `html { font-size }` scales the whole UI |

## Motion tokens

Eased tweens only — no spring physics, no bounce, anywhere.

| Token | Curve | Use | Duration token |
| --- | --- | --- | --- |
| `--ease-snappy` | `cubic-bezier(0.25, 1, 0.5, 1)` | Micro-interactions | `--duration-micro` 250ms |
| `--ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances | `--duration-enter` 550ms |
| `--ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Gentle overshoot tween (curve only) | `--duration-menu` 320ms |
| `--ease-exit` | `cubic-bezier(0.55, 0, 1, 0.45)` | Exits (always differs from entrance) | `--duration-exit` 320ms |

Buttons animate via CSS only (`hover:scale-[1.015] active:scale-[0.985]`,
`ease-snappy`); ghost/link variants transition color only. All motion must
honor `prefers-reduced-motion` (see [accessibility.md](./accessibility.md)).

## Semantic-token-only rule

Components never hardcode colors, never reference primitives, never use
Tailwind palette utilities (`bg-neutral-*`, `text-zinc-*`), never use `dark:`
variants. If a color must differ by theme, it is a semantic token.

```tsx
// Before — forbidden
<div className="bg-neutral-800 text-zinc-300 dark:bg-black border-[#222]">

// After — semantic tokens only
<div className="bg-card text-muted-foreground shadow-[var(--shadow-card)]">
```

Elevation and radius come from tokens, never inline values:
`shadow-[var(--shadow-modal|card|surface)]`, `rounded-lg` (controls),
`rounded-2xl` (cards/modals) on the `--radius` scale.
