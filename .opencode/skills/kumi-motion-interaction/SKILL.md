---
name: kumi-motion-interaction
description: Use when adding, changing, or reviewing any animation, transition, overlay, gesture, press, swipe, long-press, or living example in Kumi.
---

# Kumi Motion & Interaction — The Motion Law

Load this skill for any animation, transition, overlay, or gesture work.
Law: `docs/OVERLAY-INTERACTION.md`, `docs/INTERACTION-CONTRACT.md`,
`docs/MICRO-INTERACTIONS.md`, motion tokens in `@kumi/tokens`.

## 1. Eased tweens only — no springs, no bounce

- Every animation is an **eased tween** (`--ease-snappy`, `--ease-smooth`,
  `--ease-exit`; `--ease-spring` overshoot bezier only for menus/popovers).
- Forbidden: physics springs (`type: "spring"`), `bounce`, `animate-bounce`,
  linear easing on entrances. Curves must differ for enter vs exit.
- **Enter decelerates, exit accelerates ~1.5× faster.** Enter: ease-out;
  exit: ease-in (`--ease-exit`) at roughly two-thirds the enter duration.
- Animate `transform` and `opacity` first. `width`/`height`/`stroke-dashoffset`
  only for progress-style fills and accordion height (`0fr→1fr` + opacity).
  Never animate `left`/`top`/`margin`. No transition on layout props.
- Feedback is immediate: state change first (within one frame), animation
  explains it. Never delay the action to play an animation first.

## 2. Duration tiers — hard ceilings

| Tier | Range | Use |
| --- | --- | --- |
| Micro | 100–200ms | press, hover tint, toggle, chip select, checkmark color |
| Surfaces | 200–300ms | reveals, row enter, number roll, tab fade |
| Ceiling | **400ms max** | any surface transition; beyond this it drags |
| Progress fills | 300–500ms | bars/meters/gauges (`width`/`stroke-dashoffset`, `--ease-smooth`) |

- Hover/focus/press transitions: 150–250ms `--ease-snappy`.
- Overlays use tokens, not ad-hoc ms: `--duration-overlay-in/out` (scrim,
  dialog), `--duration-menu`/`--duration-menu-exit` (popover/menu),
  `--duration-sheet-in/out` (sheet/drawer), `--duration-tooltip-in/out`.
- Exit ≈1.5× faster than its enter, always with `--ease-exit`.

## 3. Staged overlays — never instant, never a snap

- Behavior from `@base-ui/react`; drive motion from **`data-open` /
  `data-closed`** so exit finishes before unmount (presence state).
- Sequence: backdrop → panel → content. Backdrop starts immediately; panel
  starts with it (never >50ms later); content staggers with the panel
  (30ms/item, max 10). On exit, panel and backdrop run together; the panel
  never outlives the backdrop by >50ms.
- Utilities: `s02-overlay-in/out`, `s02-dialog-in/out` (8px rise + fade),
  `s02-menu-in/out` (scale-and-settle), `s02-sheet-in/out`,
  `s02-tooltip-in/out` (fade + 2px), `s02-list-in` for menu/list content.
- Transform origin anchored: menus/popovers to trigger side (`data-side`),
  dialogs center, sheets/drawers to their edge.
- Re-toggling mid-animation restarts cleanly from current state
  (`animation-fill-mode: both`); no flash of the final state, no blocked input.

## 4. Reduced motion is a first-class end state

- `prefers-reduced-motion: reduce` collapses every animation/stagger to the
  **instant, correct end state** (globally in `choreography.css` +
  `<MotionConfig reducedMotion="user">`); components still render correctly.
- Gate loops/autoplay live with `matchMedia("(prefers-reduced-motion: reduce)")`
  or `useReducedMotion()`. Under reduced motion: no loop, no stagger delay —
  render a representative static state, stay user-driven.
- Tests assert motion-safe classes/state, never playback timing.

## 5. Micro-interactions — exact numbers

- **Press/tap:** `active:scale-[0.98]` (+ tint) at **120ms** snappy; release
  back to `scale(1)` at 180ms smooth. Keyboard Space/Enter mirrors `:active`.
  Never scale text-only links — underline/thicken instead.
- **Long-press:** threshold **500ms** (clamp 300–800) with a **visible
  progress ring/bar filling** during the hold — no invisible holds. Cancel
  on movement **>8px**, pointer leave/cancel, early release, Escape, scroll.
  Outcome reveals actions/confirmation — **never delete directly** on release.
  Always ship a visible equivalent + keyboard path (`Shift+F10`, `Delete`,
  row action button); long-press is a shortcut, never the only path.
- **Swipe/drag:** direction lock after ~8px; **1:1 tracking while dragging,
  no transition**; only the release animates. Commit at **30–40%** of the
  distance or on fling velocity; below threshold snap back fast ease-out.
  Destructive swipes reveal an action or commit **with Undo** — never an
  irreversible delete. Sheets: grabber, snap points, drag-to-dismiss plus a
  44px close button, safe-area padding, scroll lock.
- **State transitions:** success = check draws 250ms + label crossfade;
  error = one shake (≤4px, 200ms, never looped) + printed message; pending
  = spinner replaces label at stable width; numbers roll 250–350ms.
- **Cancelability:** any pointer gesture cancels on pointer-cancel, Escape,
  or scroll. Multi-tap is an optional shortcut only, never a sole path.

## 6. Living examples (autoplay loop law)

- Every `examples/<slug>.tsx` demonstrates the component *working*: a calm
  **autoplay loop** (~2.4–3s cadence) cycles the primary state — status
  advances, progress grows, selection moves, a row streams in.
- The loop **pauses on hover and focus** and **hands over permanently** the
  moment the user interacts. Deterministic (no randomness), timers cleaned
  up on unmount (gesture state in refs; pointer capture; CSS-driven where
  possible, rAF custom property for progress).
- **No "Replay" buttons** — the demo plays itself. Never runs under
  reduced motion (§4).
- Charts animate once on mount (bars from zero, lines draw, stagger ≤300ms
  total), never loop unless data is live; never gate data behind animation.

## 7. Checkable bans

- [ ] No `type: "spring"`, `bounce`, `animate-bounce`, or linear enters.
- [ ] Every duration ≤ tier ceiling; every exit ~1.5× faster than its enter.
- [ ] Overlays staged and `data-open`/`data-closed`-driven; nothing instant
      except under reduced motion, where the end state is identical.
- [ ] Only `transform`/`opacity` animate (progress fills excepted).
- [ ] Gestures: 1:1 drag, 30–40% commit, 500ms long-press with progress,
      8px tolerance, visible + keyboard equivalents, Undo for destructive.
- [ ] Example loops, pauses on hover/focus, hands over on interaction,
      cleans up, and is parked under reduced motion.
