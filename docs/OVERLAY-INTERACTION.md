# Overlay interaction contract

Every component in the Overlays family (67 folders) must satisfy this contract.
It extends `architecture/component-standard.md`; the 8-file folder shape is
unchanged.

## 1. Behavior comes from Base UI

- Use `@base-ui/react` primitives (Dialog, Popover, Tooltip, Menu, Toast, …)
  for behavior. Never hand-roll focus management, dismissal or positioning
  when a primitive exists.
- If a legacy overlay is hand-rolled (`modal`, `menu-panel`, …), migrate its
  behavior onto the matching Base UI primitive while keeping its public API.

## 2. Focus

- Modal overlays trap focus while open and restore focus to the trigger on close.
- Set an initial focus target (first field, or the dialog itself) and keep the
  focus ring visible: `focus-visible:ring-3 focus-visible:ring-ring/50`.
- Non-modal popovers must not steal focus unless they contain an input.

## 3. Keyboard

- `Escape` closes every dismissible overlay.
- Menus: arrow traversal moves `data-highlighted` items, `Home`/`End` jump,
  `Enter`/`Space` activate, typeahead where the primitive supports it.
- Dialogs: `Tab` cycles inside; the primary action is reachable in order.
- Triggers expose `aria-expanded` / `aria-haspopup`.

## 4. ARIA

- Labelled and described dialogs (`aria-labelledby` / `aria-describedby`).
- `role="alertdialog"` for confirms and destructive choices.
- Toasts announce through a polite (or assertive for errors) live region.
- Menu and select items style hover/focus with `data-highlighted:`,
  never `data-active:`.

## 5. Outside press

- Popovers, menus and non-modal panels close on outside press.
- Modal overlays block interaction with the page behind them.

## 6. Motion: staged, never instant (eased tweens only)

An overlay never pops into view. Each one plays a **staged entrance** and a
**faster exit**, driven by the primitive's `data-open` / `data-closed` state so
the exit animation finishes before unmount. Nothing appears on click without
motion (except under reduced motion, where everything collapses to the end
state).

Why: enter should decelerate (`--ease-smooth`, ease-out) so it reads as
responsive; exit should accelerate (`--ease-exit`, ease-in) and run roughly
1.5× faster so dismissal feels immediate. Only `opacity` and `transform`
animate.

### Timing tiers

| Layer | Enter | Exit | Utilities |
| --- | --- | --- | --- |
| Backdrop / scrim | fade, `--duration-overlay-in` | fade, `--duration-overlay-out` | `s02-overlay-in` / `s02-overlay-out` |
| Dialog / modal panel | `--duration-overlay-in`, 8px rise + fade | `--duration-overlay-out` | `s02-dialog-in` / `s02-dialog-out` |
| Popover / menu panel | `--duration-menu` scale-and-settle | `--duration-menu-exit` | `s02-menu-in` / `s02-menu-out` |
| Bottom sheet / drawer | slide from edge, `--duration-sheet-in` | slide out, `--duration-sheet-out` | `s02-sheet-in` / `s02-sheet-out` |
| Tooltip | fade + 2px, `--duration-tooltip-in` | fade, `--duration-tooltip-out` | `s02-tooltip-in` / `s02-tooltip-out` |
| Menu/list content | 30ms stagger per item, max 10 items | none (children leave with the panel) | `s02-list-in` |

`--ease-spring` (overshoot bezier) is allowed **only** for menus and popovers,
per the token contract. Dialogs, sheets, drawers and tooltips use
`--ease-smooth` on enter and `--ease-exit` on exit. Zero physics springs, zero
`animate-bounce`.

### Sequencing

- On enter the backdrop starts immediately and the panel starts with it
  (never more than 50ms later). Staggered content starts with the panel.
- On exit the panel and backdrop run together; the panel never outlives the
  backdrop by more than 50ms.
- Transform origin is anchored: menus/popovers to the trigger side
  (`data-side`), dialogs center, sheets and drawers to their edge.
- Re-toggling mid-animation restarts cleanly from the current state
  (`animation-fill-mode: both`); no flash of the final state.
- Ambient loops inside an overlay (breathe, shimmer) follow the existing
  mobile-stillness and `[inert]` pause rules; entrances are exempt.

`prefers-reduced-motion: reduce` collapses every overlay animation and stagger
delay to an instant, static end state (already enforced globally in
`choreography.css`).

## 7. Mobile view and interaction (390px first)

The phone is the primary surface, not a shrunken desktop. Every overlay picks
its shape by content weight:

| Content | Pattern |
| --- | --- |
| Short contextual actions / filters | Bottom sheet (`drawer-bottom`, `filter-sheet`, `command-sheet`) |
| Long or blocking forms | Full-screen dialog (`drawer-bottom` full snap or `sheet`) |
| Small anchored detail | Popover/menu, capped at `max-w-[calc(100vw-1.5rem)]` |
| Non-blocking status | Toast above the safe area |

### Bottom sheets and drawers

- Full-width, anchored to the bottom edge, rounded top corners only.
- **Grabber:** a 36–40×4px centered pill inside a drag strip at least 44px
  tall and 16px from the edges. The handle is a real affordance, not
  decoration.
- **Snap points:** half (default, `max-h-[70dvh]`) and full (`max-h-[92dvh]`);
  the sheet never grows past the viewport. The content area scrolls, the
  sheet does not.
- **Drag-to-dismiss:** 1:1 tracking while dragging (no transition), dismiss on
  a 30–40% drag or a downward fling, otherwise settle back with
  `--ease-smooth`. Always keep a 44×44 close button as an alternative
  dismiss path.
- **Dismiss paths:** scrim tap, swipe down, close button, and `Escape` on a
  hardware keyboard.
- **Safe areas:** `padding-bottom: max(1rem, env(safe-area-inset-bottom))` on
  the sheet footer; top inset for full-screen variants.
- **Scroll containment:** lock page scroll while open; the sheet body uses
  `overscroll-behavior: contain`.

### Touch and input

- Interactive targets are at least 44×44px (rows at least 44px tall); icon
  buttons get a larger hit area than their glyph.
- No hover-only affordances: every hover state has a focus/active equivalent,
  and tooltips are never the only carrier of information on touch.
- Menus: items at least 44px tall, long lists scroll inside.
- Virtual keyboard: fields stay visible above it (the docs app sets
  `interactive-widget=resizes-content`); `Enter` submits and `Shift+Enter`
  inserts a newline in composers.

### Motion on mobile

- Sheets slide from their edge with `--duration-sheet-in` / `-out`; while a
  finger drags, position is unanimated, and only the release is animated.
- Toasts enter/exit with the menu tiers; at most two stack, timer paused while
  hovered or focused.
- Reduced motion collapses slides to the instant end state (ambient loops are
  already parked on phones per `choreography.css`).

### Verification

- No horizontal overflow at 390px (overlay width `100vw`, internals scroll).
- Tests assert the grabber's accessible name, the close button, scrim
  dismissal and the body-scroll lock class where applicable.

## 8. Examples and tests

- `examples/<slug>.tsx` must be interactive and demonstrate open/close, the
  keyboard path and at least one state change.
- `<slug>.test.tsx` covers: render, open, close via Escape, outside press where
  applicable, focus restore for modals, and a reduced-motion-safe assertion
  where animation is asserted.

## 9. Scope

- Folder-only changes. Do not edit `packages/ui/src/index.ts`, the docs catalog,
  `playground.ts` or any shared file.
- Semantic tokens only: no hex, palette classes, `dark:` variants or
  glassmorphism.
