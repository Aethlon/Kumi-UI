# Claim Card

A single factual claim with its verdict, the balance of supporting and opposing evidence, confidence, and an expandable source list.

## Installation

```bash
npx shadcn@latest add @kumi/claim-card
```

## Usage

```tsx
import { ClaimCard } from "@kumi/ui/claim-card"

<ClaimCard
  claim="Backups expire on the same seven-year schedule as live records."
  verdict="supported"
  supportCount={4}
  opposeCount={1}
  confidence={81}
  sources={["Retention schedule v9 §4.2", "Run log 2026-09-11"]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `claim` | string | required | The assertion being judged |
| `verdict` | `"supported" \| "refuted" \| "contested" \| "unverified"` | required | Badge + icon state; never colour alone |
| `supportCount` / `opposeCount` | number | required / `0` | Dot-matrix tallies |
| `confidence` | number (0–100) | — | Clamped percentage shown only when provided |
| `rationale` | string | — | One-line reasoning under the tallies |
| `sources` | string[] | `[]` | Listed behind the expand toggle |

## Accessibility

- Verdict is icon + uppercase text; counts are text, so they read aloud correctly.
- The sources toggle uses `aria-expanded` with a count in its label.
- Focus rings follow the library standard.

## When to use

- Fact-check queues, claim verification in research reports.

## When not to use

- Final decisions — use `VerdictCard`; the underlying documents — use `EvidenceCard`.

## Interaction

- State changes are tweened (150–300ms, `--ease-snappy` / `--ease-smooth`); reveals are staged and reads use printed words beside every colored indicator, never color alone.
- Bars, meters and progress fills transition their width; lists stagger once on mount (≤300ms total) and the final state always renders under `prefers-reduced-motion`.
- Interactive targets are at least 44px on touch screens, every hover state has a focus/active equivalent, and nothing overflows horizontally at 390px.
- The example is a living preview: a deterministic ~2.6s autoplay loop that pauses on hover/focus, hands over permanently on the first interaction, cleans up its timers on unmount, and stays static (user-driven) under `prefers-reduced-motion: reduce`.
