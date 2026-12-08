# Accessibility contract

Target: **WCAG 2.2 AA** for every component in `packages/ui/` and every
block in `packages/blocks/`. A component that cannot meet AA does not ship
as `stable` (see the `status` field in
[component-standard.md](./component-standard.md)).

## Keyboard contract by component family

Every interactive element is reachable and operable by keyboard alone,
with a visible focus indicator (`focus-visible:ring-3 ring-ring/50` —
never removed).

| Family | Contract |
| --- | --- |
| Actions (`button`, links) | Native elements; Enter/Space activate; disabled is unfocusable and announced |
| Forms (`input`, `select`, `textarea`, `checkbox`, `radio`, `switch`) | Native semantics first; labelled via `<label>`/`aria-labelledby`; error via `aria-invalid` + describedby |
| Tabs | Left/Right arrows move, Home/End jump; roving tabindex; `tablist`/`tab`/`tabpanel` roles |
| Menus, dropdowns, selects | Up/Down arrows, Home/End, typeahead, Esc closes and restores focus to trigger |
| Overlays (`dialog`, `drawer`, `popover`, `sheet`) | Esc closes; focus trapped inside; focus returns to trigger on close |
| Sliders | Arrows step, Home/End min/max, PageUp/PageDown large step; `aria-valuenow/min/max` |
| Accordion | Up/Down between headers, Enter/Space toggles, `aria-expanded` |
| Tooltips | Shown on focus and hover; Esc dismisses; content reachable by screen reader |
| Command palette | Up/Down + typeahead filtering; Enter selects; Esc closes |
| Tables/grids | Native table semantics; row/cell navigation only via grid pattern where claimed |
| Toasts/live regions | Non-interactive by default (`aria-live`); action buttons are focusable and labelled |

Escape from every overlay and every composite widget is mandatory. No
keyboard trap exists outside a modal overlay, and modal traps always have
an exit.

## Focus management for overlays

| Moment | Required behavior |
| --- | --- |
| Open | Focus moves to the overlay (first focusable element or the container) |
| While open | Background is inert to pointer and keyboard; Tab cycles inside |
| Close (Esc, save, dismiss) | Focus returns to the triggering element |
| Nested overlays | Each layer restores focus to its own trigger; only the top layer is active |
| Programmatic close | Same restoration as user close — no focus lost to `<body>` |

## ARIA patterns

- Prefer native elements and Base UI primitive semantics over hand-rolled
  roles. Add a role only when no native element fits, and implement the
  full APG pattern for that role (states, properties, keyboard).
- Icon-only controls carry `aria-label`; decorative icons are `aria-hidden`.
- Headings, landmarks, and lists use native elements — never `div` with a role it already has.
- State is exposed, not styled only: `aria-expanded`, `aria-pressed`,
  `aria-selected`, `aria-invalid`, `data-active`/`data-running` pairs where
  visual state exists.
- Status changes use live regions (`aria-live="polite"` by default;
  `assertive` only for the toasts/alerts pattern).

## Reduced motion

| Mechanism | Requirement |
| --- | --- |
| CSS | Global `prefers-reduced-motion` block collapses animations/transitions |
| JS motion (`motion/react`) | `MotionConfig reducedMotion="user"` — transforms/layout disabled for those users |
| New motion | Must degrade to instant or opacity-only; never fight the two mechanisms above |
| Aurora drift | Single slow eased alternate; disabled under reduced motion |

## Contrast rule

| Pair | Minimum |
| --- | --- |
| Body/primary text on its surface | 4.5:1 |
| Muted text (`text-muted-foreground`) on any surface it renders on | **4.5:1 — no exceptions for "secondary" copy** |
| Large text (≥24px / 18.66px bold) | 3:1 |
| Focus indicator against adjacent colors | 3:1 |
| Disabled controls | Exempt per WCAG, but still announced correctly |

Muted text is where this system most often breaks AA — verify every new
`muted-foreground` pairing against each surface it can land on.

## Testing

- axe-core runs in the unit suite for every component (see
  [testing-standard.md](./testing-standard.md)); zero violations required.
- Keyboard and focus behavior are covered by interaction tests, not by axe.

## Manual checklist (per component, before `stable`)

- [ ] Full task completed keyboard-only, including Esc and focus return
- [ ] Screen reader spot-check (NVDA/JAWS or VoiceOver): name, role, state announced
- [ ] 320px width / 200% zoom: no clipped controls, no horizontal scroll
- [ ] `prefers-reduced-motion` on: no movement beyond opacity
- [ ] Light and dark: muted text checked at 4.5:1 on every surface
- [ ] Forced-colors mode spot-check for overlays and selected states
