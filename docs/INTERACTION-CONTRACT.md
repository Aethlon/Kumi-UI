# Interaction & motion contract (every component)

Extends `architecture/component-standard.md`. Overlays additionally follow
`docs/OVERLAY-INTERACTION.md` (§6 staged motion, §7 mobile). This contract
covers everything else: forms, navigation, data display, conversation,
composer, agents, developer, intelligence and generative families.

Goal: a component should feel obvious the first time someone uses it and
should never change state without the eye being able to follow.

## 1. Feedback on every interaction

- Hover, focus and press states on every interactive element, with an eased
  transition (`150–250ms`, `--ease-snappy`). No transition on layout props.
- Press feedback is visible: background shift, or `active:scale-[0.98]` on
  buttons/chips that carry an action.
- `focus-visible:ring-3 focus-visible:ring-ring/50` on every focusable control.
- Disabled state is explicit (`disabled:` styles and `aria-disabled` where a
  native disabled attribute is unavailable).

## 2. Appearing and leaving surfaces

Anything that appears or disappears animates, never snaps:

- Inline reveals (accordions, collapsibles, expandable rows, disclosure
  sections): animate height/opacity with an eased tween (e.g.
  `grid-template-rows: 0fr → 1fr` + opacity), driven by the open state.
- Banners, inline notices and toasts: staged enter/exit before unmount
  (`s02-pop-in/out` timing), with a polite live region where the content is
  announced.
- Tab panels and step content: fade/slide between panels (`s02-list-in` or a
  150ms fade), not an instant swap.
- Anything with a backdrop or floating surface follows the overlay contract.

Exit animations must finish before unmount (presence state), and re-toggling
mid-animation restarts cleanly.

## 3. State changes

- Numbers that change (counts, totals, scores, metrics) animate the delta:
  a short count-up or a width/opacity tween. Never leave the user guessing
  which value changed.
- Progress bars, meters and gauges transition their fill (`width` or
  `stroke-dashoffset`, 300–500ms `--ease-smooth`).
- Selection changes move a highlight when the primitive supports it, or at
  minimum animate the background/check.
- Status changes (running → done, pending → error) animate the indicator
  (dot, icon swap, badge tone) with a 150–250ms tween.

## 4. Charts and data display

- Animate once on mount: bars grow from zero, lines draw, areas fade in,
  staggered ≤ 300ms total. Eased, never looping unless the data is live.
- Live data ticks with a calm pulse (`s02-breathe`), not a flicker.
- Always render the final state under reduced motion, and never gate data
  behind the animation.

## 5. Touch and mobile

- Interactive targets are at least 44px on touch screens (icon buttons get a
  padded hit area), with spacing between adjacent targets.
- No hover-only affordances: every hover state has a focus/active
  equivalent. Tooltips are supplementary, never the only carrier.
- Long content scrolls inside its own container (`overscroll-contain`);
  nothing overflows horizontally at 390px.
- Sticky bars and fixed footers respect safe-area insets.

## 6. Motion safety

- `prefers-reduced-motion: reduce` collapses every animation and transition to
  the instant end state (already enforced globally in `choreography.css`), and
  components must still render correctly when animations are off.
- Eased tweens only. `--ease-spring` (overshoot) is reserved for menus and
  popovers; zero physics springs, zero `animate-bounce`.
- Animate `opacity` and `transform` first; `width`/`height`/`stroke-dashoffset`
  only for progress-style fills.
- No animation may block input or delay content indefinitely.

## 7. Color with intent (telemetry hues)

Components that show state, kind, severity or category carry the semantic
reactive hues and `--brand` the way `child-run-row` does: a colored dot, badge,
icon tile, bar segment or connector.

- One hue per meaning, the same meaning across the whole library:
  `--rx-emerald` passing / healthy / done, `--rx-amber` warning / needs
  attention, `--rx-rose` error / destructive / failed, `--rx-sky` info / neutral
  live, `--rx-violet` memory / agent identity, `--rx-cyan` and `--rx-orange`
  for secondary kinds, `--brand` for the active or live path.
- Color lives on the indicator, never on body paragraphs: text stays
  `foreground` / `muted-foreground`.
- Color is never the only signal: every colored state also has a printed word
  or an icon with an accessible name.
- No decorative rainbow fills on static chrome; no color on an element that
  carries no meaning.

## 8. Living examples (the autoplay loop)

Every `examples/<slug>.tsx` demonstrates the component *working*, not just
sitting there:

- A calm autoplay loop cycles the component's primary state (status advances,
  progress grows, selection moves, a row streams in) roughly every 2.4–3s.
- The loop pauses on hover and focus, and hands over permanently the moment
  the user interacts with the demo.
- The loop is deterministic (no randomness), cleans up its timers on unmount,
  and never runs under `prefers-reduced-motion: reduce` (the example then
  renders a representative static state and stays user-driven).
- No "Replay" buttons: the demo plays itself.

## 9. Verification

- Tests cover render + the primary interaction (toggle, select, submit,
  expand) and assert motion-relevant state (open/closed data attributes,
  motion-safe classes), never animation playback timing.
- Folder contract stays intact: 8 files, registry `stable`, real deps, brief
  docs, interactive example.
