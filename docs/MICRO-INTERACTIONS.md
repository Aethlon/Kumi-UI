# Micro-interactions

The small, immediate responses that make a component feel alive and honest:
a press that depresses, a hold that fills, a swipe that follows the finger, a
check that draws itself, an error that shakes once. This doc defines the
patterns and the numbers; `docs/INTERACTION-CONTRACT.md` defines where they
apply.

Research base: NN/g microinteractions, Material gestures, practical animation
timing guidance (100–200ms micro, 200–300ms surfaces, 300–400ms ceiling), and
long-press pattern guidance (≈500ms threshold, movement tolerance, always a
non-gesture equivalent).

## 1. Principles

1. **Feedback is immediate; polish is short.** A press must register within
   one frame (~16ms); its animation runs 100–200ms. Nothing above 400ms.
2. **Never delay the action.** The state change happens first, the animation
   explains it.
3. **Animate the property that communicates.** Scale for press, translate for
   dismissal, opacity for appearance, stroke for progress. Never animate
   `left`/`top`/`margin`.
4. **Honest dragging.** While a finger is down, position follows 1:1 with no
   transition. Only the release is animated: commit accelerates, cancel
   snaps back fast with ease-out.
5. **One idea per animation.** Two overlapping motion stories read as noise.
6. **Cancelable.** Any pointer-driven interaction cancels on move beyond
   tolerance, pointer cancel, Escape, or scroll.
7. **Reduced motion is a first-class state**, not a degradation: the end
   state must be identical, just instant.

## 2. Timing and easing

| Token | Use |
| --- | --- |
| 50–100ms | color/opacity tick, checkmark color |
| 150–200ms | press/release, hover, toggle, chip select (`--ease-snappy`) |
| 200–300ms | reveal/collapse, row enter, number roll (`--ease-smooth`) |
| 300–400ms | maximum for any surface transition; beyond this it drags |
| exit | ~1.5× faster than enter, `--ease-exit` |
| enter | decelerate (`--ease-smooth`); never linear |

Overshoot (`--ease-spring`) is reserved for menus/popovers; no bounce anywhere.

## 3. Pattern catalogue

### 3.1 Press / tap
- Target: buttons, chips, list rows, cards with an action.
- Press: `scale(0.98)` + a slightly stronger tint, 120ms snappy.
- Release: back to `scale(1)`, 180ms smooth.
- Keyboard activation mirrors press: `:active` on Space/Enter hold.
- Never scale text-only links; underline/thicken instead.

### 3.2 Long press (press-and-hold)
- Threshold **500ms** (clamp 300–800).
- **Progress feedback**: a ring or bar fills during the hold so the user
  knows something is coming. No invisible hold.
- **Cancel**: movement > 8px, pointer leave/cancel, release before threshold,
  Escape, scroll.
- **Outcome**: reveal actions (context menu, selection mode) or open a
  confirmation. Never delete directly on release.
- **Always an equivalent**: a visible menu/button and a keyboard path
  (`Shift+F10`, `Delete`, or the row's action button) do the same thing.
  Long press is a shortcut, never the only path.
- Haptic buzz on commit where `navigator.vibrate` exists (optional, no-op
  otherwise; never required).
- Teach it: a hint label ("Hold to delete") the first time, or a grabber.

### 3.3 Swipe / drag
- Direction lock after ~8px.
- Track 1:1 while dragging (no transition).
- Commit at 30–40% of the distance or on velocity/fling.
- Below threshold: snap back with a fast ease-out.
- Destructive swipes either reveal an action or commit with Undo — never an
  immediate irreversible delete.

### 3.4 Multi-tap
- Double tap is an optional shortcut only (zoom, like). Never the sole path,
  never on a control that also has a single-tap action with a different
  meaning.

### 3.5 State transitions
- **Success**: check draws (stroke-dashoffset 250ms), label crossfades,
  emerald tone.
- **Error**: one shake (3 oscillations, ≤4px, 200ms) + rose tone + printed
  message. Never loop the shake.
- **Pending**: spinner replaces the label; width stays stable.
- **Numbers**: roll or count 250–350ms; never leave the old value visible
  after the new one is known.

### 3.6 Hover / focus intent
- Hover tint 150ms.
- Tooltip: 300ms after hover rest, 0ms on keyboard focus, hide 80ms.
- Menus open on hover-intent only where a delay won't feel laggy.

### 3.7 Optimistic feedback
- Apply the change immediately, animate the reconciliation if it comes back.
- Offer Undo for 5s in a toast; undo itself animates (row back in).

## 4. Implementation rules (React)

- Use pointer events (`pointerdown/move/up/cancel`) with
  `setPointerCapture`; clean every listener and timer on unmount.
- Keep gesture state in refs, expose only a small state (`pressing`,
  `progress`, `phase`) so the animation is CSS-driven where possible.
- Prefer CSS transitions/`@keyframes` on `transform`/`opacity`; drive progress
  with a CSS custom property updated from a `requestAnimationFrame` tick.
- Gate autoplay with `matchMedia("(prefers-reduced-motion: reduce)")` read live.
- Tests use fake timers and pointer events, assert *state*, never wall-clock
  timing: threshold crossed → callback fired; moved 10px → cancelled; Escape
  → cancelled.

## 5. Where this lands in Kumi

- `@kumi/hooks`: `useLongPress` (threshold, movement tolerance, progress,
  cancel, keyboard-complete callback) as the shared primitive.
- Destructive rows and cards (messages, files, tasks, attachments, tags):
  long press reveals actions + confirm; swipe reveals delete with undo.
- Toggles, chips, tabs, menu items: press/release polish.
- Forms: error shake once, success check draw.
- Agents/telemetry: number rolls, status transitions (already in the motion
  contract).
