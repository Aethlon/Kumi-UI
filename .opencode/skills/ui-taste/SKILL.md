---
name: ui-taste
description: Use when designing, building, reviewing, or polishing any user interface (any stack) where quality, hierarchy, or completeness matters and no narrower design skill applies.
---

# UI Taste — General Rules for Genuinely Good UI

A stack-agnostic rule set. Apply it to any screen, component, form, or page
before calling the work done. Rules are checkable; §9 is the final gate.

## 1. Hierarchy before decoration

- **One primary action per view.** There is exactly one element a first-time
  user should act on; everything else is secondary, tertiary, or text.
- Scale and weight do the work: size, weight, contrast, and position create
  hierarchy — not color boxes, shadows, or borders around everything.
- If two elements compete at equal emphasis, demote one until the answer to
  "what do I do first?" is obvious in under two seconds.
- Headings introduce the content below them; a heading equidistant from the
  block above and below belongs to neither (more space above than below).

## 2. Spacing rhythm and grouping

- Use a **4/8px scale** (base 8px, 4px half-step inside controls, 2px only
  for hairline/focus offsets). No arbitrary values (`13px`, `mt-7`, `gap-3.5`).
- **Proximity law:** space inside a group < space between groups. Label↔control
  ≈8px, between fields ≈16px, between cards ≈24px, between sections ≥64px.
- Alignment is grouping: share left edges within a column; never nudge one
  element optically without a reason a reviewer can name.
- Empty space is structure. Do not pad to "fill" a layout; center or remove.

## 3. Contrast and legibility

- Body text meets **4.5:1** contrast (3:1 for large text ≥24px). Never place
  body copy in a low-contrast muted tone just to look "quiet".
- Text stays neutral (`foreground`/`muted-foreground` tiers); **indicators**
  carry color. Status color on a dot/badge/bar, never on the sentence itself.
- Muted text is for secondary facts only — labels, timestamps, hints — never
  for content the user must read to act.
- Verify contrast in both themes when a theme system exists; a token that
  passes dark and fails light is a bug, not a theme choice.

## 4. Typography discipline

- Few sizes: two body sizes (e.g. 14/20 and 16/24) plus display sizes.
  A new size needs a new job, not a new feeling.
- **No bold body text.** Weight 400 for body/labels/buttons; 600 only for
  headings; hierarchy comes from size + spacing + tone, not bold everywhere.
- Data that changes or aligns (counts, prices, timestamps, tables) uses
  **tabular numbers** and a mono/data face for IDs and metrics.
- In dense rows/lists, **truncate with ellipsis** (and a title/detail path)
  rather than wrap to a second/third line that breaks the rhythm.
- Line-height ≥1.4 for body; prose measure ≤ ~65ch. All sizes relative (`rem`)
  so user font scaling scales the UI.

## 5. Completeness — every state, worst-case content

- Design **all states before polishing one**: default, hover, focus-visible,
  active/pressed, disabled, loading, empty, error, success. A missing state
  is an unfinished component, however pretty the default is.
- Test worst-case content: longest realistic name/email/title, huge counts,
  zero items, missing fields, non-Latin text, one-character values. Truncate,
  scroll, or paginate — never overflow, overlap, or push the primary action out.
- **390px first**: check the narrowest phone width before desktop. No
  horizontal overflow; long content scrolls in its own container; targets
  ≥44px with spacing; sticky bars respect safe-area insets.
- Loading shows a skeleton/spinner at stable dimensions (no layout shift when
  content lands); empty states explain and offer the next action; errors say
  what happened and how to recover, adjacent to the failing control.

## 6. Motion with purpose

- Motion explains a change (where it came from, where it went, what state
  changed) or it is removed. Decoration-only animation is cut.
- Short and eased: micro 100–200ms, surfaces 200–300ms, 400ms ceiling;
  enter decelerates, exit accelerates (~1.5× faster). Nothing snaps except
  under reduced motion, where the identical end state appears instantly.
- Every interactive element gives feedback on hover, focus, and press.
  No hover-only affordances: each has a focus/active equivalent, and nothing
  essential is reachable only by hover or only by a hidden gesture.
- Honor `prefers-reduced-motion` twice over: gate loops and collapse
  transitions; never loop forever behind the user's back.

## 7. Honesty

- **No fake data presented as real.** Seed/demo numbers must be labelled or
  plausible-and-marked; never invent metrics, testimonials, or live-looking
  telemetry the product does not have.
- **No color without meaning.** Every hue maps to one status/kind everywhere
  it appears, and every colored state also has a printed word or icon with an
  accessible name — color is never the only signal.
- Labels say what happens ("Save changes", not "Submit"); destructive actions
  are named, separated, and confirmed or undoable — never irreversibly
  deleted by a swipe, long-press, or stray tap.

## 8. Restraint and accessibility

- No gradients, glows, glass/blur, or drop shadows **for decoration**. Depth
  is surface contrast + **hairline borders** (1px, quiet alpha). If an effect
  disappeared, the UI should lose nothing but noise.
- One accent hue with intent; structural chrome stays neutral. Cards contain
  content, not other cards; avoid nested boxes and shadow stacking.
- Accessibility is baseline, not a feature: visible focus ring on every
  focusable element (never removed), full keyboard path with Escape/arrow
  semantics, ARIA names on icon-only controls, targets ≥44px, contrast §3.
- Icon-only controls need an accessible name; images that mean something need
  alt text; decorative ones are hidden from assistive tech.

## 9. Final self-check — answer yes/no before finishing

1. Can a first-time user name the one primary action within two seconds?
2. Is every gap/padding on the 4/8px scale, with groups tighter than gaps?
3. Does all body text pass 4.5:1 in every theme, with color only on indicators?
4. Are there ≤4 text sizes, no bold body, tabular numbers for changing data?
5. Do dense rows truncate instead of wrapping, at longest realistic content?
6. Are loading, empty, error, success, disabled, focus, and pressed all designed?
7. Does it hold at 390px with no horizontal overflow and ≥44px targets?
8. Does every animation explain a change, respect the duration ceiling, and
   collapse correctly under reduced motion?
9. Is every color tied to a meaning *and* paired with a printed word/icon name?
10. Is any data fake, decorative gradient/glow/glass/shadow, or nested card?
11. Can the whole view be operated by keyboard alone, focus always visible?
12. Would removing all decoration leave the hierarchy and meaning intact?
