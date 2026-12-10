# Frame section

A titled slice inside a bordered instrument frame. It renders a `<section>` with an optional title/description/meta/actions header row and a body region, designed to stack inside `FrameBody` within a `FrameLayout` or `FramePanel`.

## When to use

- Use it to split one frame body into labelled slices (Runs, Usage, Logs) with hairline dividers between them.
- Use `variant="divided"` for stacked sections so only the joins draw a rule.
- Do not use it for page/marketing sections with large headings — use `SectionBlock` for those.
- Do not use it as a standalone card on a page — wrap it in a frame (`FrameLayout`/`FramePanel`) or it has no border context.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Section title |
| `description` | `ReactNode` | — | Supporting line under the title |
| `meta` | `string` | — | Dotmatrix telemetry meta beside the title |
| `actions` | `ReactNode` | — | Right-aligned controls (e.g. collapse toggle) |
| `children` | `ReactNode` | — | Section content |
| `variant` | `"default" \| "muted" \| "divided"` | `"default"` | Fill / divider rule |
| `density` | `"flush" \| "compact" \| "comfortable"` | `"comfortable"` | Padding |
| `className` | `string` | — | Merged after the component classes |

Slots: `frame-section`, `frame-section-header`, `frame-section-title`, `frame-section-description`, `frame-section-meta`, `frame-section-actions`, `frame-section-body`.

## Variants

- `default` — transparent slice.
- `muted` — muted well fill.
- `divided` — top hairline on every slice except the first (`first:border-t-0`).
- Density controls padding only; use `flush` when a parent `FrameBody` already pads.

## Accessibility

- Renders a semantic `<section>`; give it `aria-label` when the title is not a heading you control.
- Collapse/expand controls belong in `actions` as real buttons with `aria-expanded`, so keyboard focus and state come from the primitives.
- Title/meta truncate or wrap at 390px without overflowing; a changed `meta` settles in with a 200ms tween and the body enters with a 240ms tween, both collapsing under `prefers-reduced-motion`.

## Do / don't

- Do keep `meta` to short telemetry (counts, ranges).
- Do not nest `FrameSection` inside `FrameSection` — use sibling slices with dividers.
- Don't rebuild collapse behaviour with bare divs; wire a `Button` in `actions`.
