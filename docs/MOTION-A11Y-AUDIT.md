# Motion & A11y Audit — System 02 Component Library

- **Scope:** `src/components/ui/` — 198 `.tsx` files (read-only audit; no source files edited).
  Showcase/docs files under `src/showcase/` and `src/docs/` are cited only where they affect
  library consumers or were in the grep path.
- **Method:** ripgrep sweeps (`spring`, `bounce`, `animate-*`, `cubic-bezier`, `setInterval`,
  `requestAnimationFrame`, `matchMedia`, `font-bold|font-semibold|font-medium`, `<img`, `<iframe`,
  `role="button"|"meter"|"progressbar"`, `dark:`, hex literals, palette utilities, `TODO|FIXME|console.`),
  a tag-aware node script for icon-only buttons / raw `<button>` focus rings / non-native interactives,
  and spot-reads of every flagged file. False positives from the automated passes are called out
  explicitly (render-prop buttons, `classes`-variable focus rings).
- **Note on line numbers:** files were being edited concurrently during the audit (e.g. `drawer.tsx`,
  `sidebar.tsx`, `count-up.tsx` shifted by a few lines mid-audit). Every `file:line` below was
  re-verified with a final grep immediately before writing; small drift may still occur afterwards.
- **Severity:** P0 = blocks task completion / completely inaccessible. **P1** = WCAG failure or
  violation of a non-negotiable AGENTS.md rule affecting users. **P2** = inconsistency, hygiene,
  or a failure mitigated by surrounding text/controls.

## Headline counts (verified)

### Motion

| Check | Result |
|---|---|
| `type: "spring"` (spring physics) in `src/` | **0**. The only “spring” is `easeSpring` in `src/lib/motion.ts:24-28` — a `type:"tween"` with the overshoot curve `cubic-bezier(0.34,1.4,0.64,1)`, explicitly allowed by AGENTS.md §5. Used by `tabs.tsx`, `segmented-control.tsx`. |
| `bounce` / `animate-bounce` | **0** in all of `src/`. |
| `animate-pulse` | **0 in `ui/`**; 2 in showcase only — `src/showcase/AgentRun.tsx:94`, `src/showcase/RunDashboard.tsx:89`. |
| `animate-spin` | 2 in `ui/` — `spinner.tsx:10`, `toast.tsx:162` (both covered by the global reduced-motion collapse). |
| `animate-caret-blink` | 1 — `input-otp.tsx:64` (CSS, covered globally). |
| Raw `cubic-bezier(...)` literals in `ui/` | **5** — `drawer.tsx:73,122,142`, `toast.tsx:38,63`. (Token definitions in `system02.css:380-383` and numeric mirrors in `lib/motion.ts` are the sanctioned locations.) |
| `setInterval` in `ui/` | **4 sites / 3 files** — `carousel.tsx:24`, `streaming-text.tsx:30`, `thinking-loader.tsx:37,46`. |
| `requestAnimationFrame` in `ui/` | 3 files — `count-up.tsx:23,25`, `radial-progress.tsx:29` (single frame-flip, CSS tween), `code-editor.tsx` (layout, not motion). |
| `motion/react` in `ui/` | 5 files — `blur-text.tsx` (**has** `useReducedMotion`), `agent-activity-stream.tsx`, `sparkline.tsx`, `segmented-control.tsx`, `tabs.tsx` (**none** call `useReducedMotion`). |
| JS-driven animations **lacking** any `prefers-reduced-motion` check | **7 components** — `carousel` (autoplay), `magnetic-button`, `count-up`, `agent-activity-stream`, `sparkline`, `segmented-control`, `tabs`. |
| CSS infinite animations | `s02-breathe` (`system02.css:721`, 1.8s), `s02-marquee` (`system02.css:726`, 32s linear), `s02-shimmer` (`system02.css:752`, 2s), caret-blink (762-765), aurora (gated behind `no-preference`, `system02.css:584-593`). All covered by the global collapse at `system02.css:768-774`. |

**Global reduced-motion coverage — verified, with one structural gap.** `system02.css:768-774`
collapses every CSS `animation`/`transition` to `0.01ms` / 1 iteration under
`prefers-reduced-motion: reduce`, and `src/main.tsx:10` wraps the showcase in
`<MotionConfig reducedMotion="user">`. That covers all CSS-driven motion (marquee, breathe,
shimmer/skeleton, pop/menu utilities, spinner, gauge/radial CSS tweens). It does **not** cover
JS-driven motion: `setInterval` state changes, `requestAnimationFrame` counters, pointer-driven
transforms, and `motion/react` layout/opacity animations all keep running because the library
barrel (`src/lib/index.ts`) exports no `MotionConfig` wrapper — only the showcase `main.tsx`
provides one. Library consumers who don’t wrap their own app get no protection for the 7
components above. Exemplars that do it right inside the component:
`thinking-loader.tsx:28-32` (matchMedia + change listener, pauses both intervals),
`streaming-text.tsx:25` (one-shot check, snaps to full text),
`back-to-top.tsx:27` (checks at click time, `behavior:"auto"`),
`blur-text.tsx:17` (`useReducedMotion()`).

### Accessibility

| Check | Result |
|---|---|
| `font-bold` / `font-extrabold` / `font-black` | **0 in all of `src/`** — the AGENTS.md ban holds. |
| `font-semibold` in `ui/` | 5 lines — `markdown-renderer.tsx:16` (`<strong>` in body copy), `:87,:89,:91` (`h1–h3`, legitimate display headings), `slide-artifact.tsx:34` (slide title in a `<p>`). |
| `font-medium` in `ui/` | 7 lines — 2 legitimate data uses (`chart.tsx:259`, `file-icon.tsx:34`, both OpenMono data), 5 off-law (see findings). |
| Icon-size buttons (`size="icon*"` literals in `ui/`) | **31 sites** (30 icon-only + `event-calendar.tsx:63` “Today”, which has text). **0 truly missing an accessible name** — every icon-only site has `aria-label`, visible text, or `sr-only` text; the 3 automated suspects (`dialog.tsx:66-75`, `sheet.tsx:66-75`, `toast.tsx:112,118`) are Base UI render-prop patterns whose merged children / primitive `aria-label="Close toast"` supply the name. `icon-button.tsx:11-34` even *requires* `label` and sets `aria-label={label}`. |
| `<img>` without `alt` | **0 of 2** — `image-artifact.tsx:24` and `image-viewer.tsx:34-38` both take a required `alt: string` prop. The only `<iframe>` (`live-preview.tsx:177-179`) has `title`. |
| `role="button"` on non-button elements | **2** — `file-upload.tsx:47` and `flip-card.tsx:19`. Both are complete: `tabIndex={0}`, Enter/Space `onKeyDown`, `aria-label`/`aria-pressed`, `focus-visible:ring-3`. |
| Progress/meter roles present | `role="meter"`: `gauge.tsx:19`, `confidence-indicator.tsx:25`, `eval-dashboard.tsx:43`, `model-benchmark-card.tsx:49`, `retrieval-result.tsx:34`. `role="progressbar"`: `context-meter.tsx:40`, `cost-tracker.tsx:90`, `gantt-chart.tsx:58`. Base UI `Progress` primitive (`progress.tsx:12`) supplies progressbar semantics. `role="img"` summaries: `sparkline.tsx:33`, `activity-heatmap.tsx:38`, `audio-waveform.tsx:19`, `treemap.tsx:40`. **Missing:** `radial-progress.tsx` (no role at all), `token-budget.tsx` bars (title-only). |
| Color-only status | `StatusIndicator` defaults to a visible text label (`status-indicator.tsx:38,55`), but internal `showLabel={false}` usages (**3**: `agent-crew.tsx:62`, `agent-roster.tsx:41`, `agent-tree.tsx:93`) render an empty `role="status"` with only a colored `aria-hidden` dot — status is color-only there. Demo usage (`src/docs/demos/list.tsx:16`) is fine per brief. Contrast: `navigation-rail.tsx:46` keeps `aria-label={item.label}` even when `showLabels=false`. |
| Raw `<button>` without `focus-visible` | 4 automated hits → 1 true positive. `list.tsx:73` is a false positive (ring is in the `classes` variable at `list.tsx:39`); `segmented-control.tsx:54` is covered by the wrapper ring (`:47`, `ring-2` on focus-within state); `sidebar.tsx:296-313` rail is `tabIndex={-1}` mouse-only by design. **True positive:** carousel dots, `carousel.tsx:89-99`. |

### Production hygiene

| Check | Result |
|---|---|
| `TODO` / `FIXME` / `console.log` in `src/` | **0** (the word “console” appears 3× in demo prose, e.g. `Gallery.tsx:536` “operator console” — not logging calls). |
| `dark:` classes in `ui/` | **5 lines / 4 files** — `context-menu.tsx:106`, `input-otp.tsx:33`, `input-otp.tsx:56`, `native-select.tsx:27`, `toggle.tsx:9`. Plus `chart.tsx:8` (`dark: ".dark"` Recharts theme key — not a class, see findings). There is **no `@custom-variant dark`** anywhere in `src/`, so Tailwind v4’s default applies: `dark:` follows the OS `prefers-color-scheme` media query, *not* the app’s `.light` class (`theme.tsx:56`). In a light-forced app on a dark OS these rules fire incorrectly. |
| Hex colors in `ui/` | **16 `#RRGGBB` tokens** + 3-digit selector strings. Sanctioned exceptions: color-picker presets (`color-picker.tsx:14-16` 12 presets, `:23` and `:87` default/fallback `#2dd4bf` — 14 tokens), terminal forced-dark surface (`terminal.tsx:63` `bg-[#0B0B0D]`, documented at `:57`). Non-exception noted: `chart.tsx:66` Recharts stroke selectors `[stroke='#ccc']` / `[stroke='#fff']` (matching library-internal SVG attrs, defensible but hard-coded). |
| Palette utilities (`bg-neutral-*`, `text-zinc-*`, …) | **0** in `ui/`. Residual raw color: `text-white` ×1 (`color-picker.tsx:74`, check icon on presets), `bg-black/10` ×1 (`drawer.tsx:73`, should be `bg-overlay` per AGENTS.md §6), `bg-black/*` in the same drawer line. |
| `backdrop-blur` / `backdrop-filter` in `ui/` | **1** — `drawer.tsx:73`: `supports-backdrop-filter:backdrop-blur-xs` on the overlay. Directly violates AGENTS.md §1/§6 (“Zero glassmorphism. Zero blur.”). |
| `color-mix(...)` in `ui/` | Expected/allowed pattern (token-derived): `activity-heatmap.tsx:5-7`, `funnel-chart.tsx:38`, `guardrail-funnel.tsx:62`, `treemap.tsx:52`, `token-budget.tsx:93`, `input-group.tsx:17,25`, `button.tsx:12`, `card.tsx:36`, `option-selector-card.tsx:53`, `terminal.tsx:67,76,125`, `timeline.tsx:41`. All reference `var(--…)` tokens — no finding. |

## Findings

| # | File:line | Category | Sev | Finding & fix sketch |
|---|---|---|---|---|
| 1 | `carousel.tsx:22-29, 46-47` | Motion / WCAG 2.2.2 | **P1** | Autoplay `setInterval` has no reduced-motion gate and no visible pause control; pause is hover-only (`onMouseEnter`/`onMouseLeave`). Keyboard and reduced-motion users cannot stop it. Fix: gate the effect on a `matchMedia`/`useReducedMotion` check (copy `thinking-loader.tsx:27-50` pattern), add a visible pause/play `Button` with `aria-label`, and pause on `onFocus`/`onBlur` (focus-within) as well as hover. |
| 2 | `carousel.tsx:60` | A11y | **P1** | Inactive slides get `aria-hidden={slideIndex !== safe}`, but any focusable descendants inside hidden slides remain tabbable — focus can land inside an `aria-hidden` subtree. Fix: add `inert` to non-active slides (React 19 supports `inert` boolean) and drop reliance on `aria-hidden` alone. |
| 3 | `carousel.tsx:89-99` (dot class at `:96`) | A11y / Focus | **P1** | Dot buttons are `h-1.5` (6px tall) with **no `focus-visible` ring** — the one true raw-button focus gap in `ui/`, and below WCAG 2.5.8’s 24px target minimum. Fix: pad the hit area to ≥24px (e.g. `size-6` flex centering the 6px pill `span`) and add `focus-visible:ring-3 focus-visible:ring-ring/50`. |
| 4 | `tabs.tsx:116-117`, `segmented-control.tsx:69-70`, `sparkline.tsx:39,46`, `agent-activity-stream.tsx:21,31` | Motion | **P1** | Four `motion/react` components animate via JS (layoutId indicator slides, stroke-dashoffset draw, stagger fade-up) with no `useReducedMotion`. The global CSS collapse cannot reach them, and the library ships no `MotionConfig` — only the showcase `main.tsx:10` wraps one. Library consumers get full motion under `prefers-reduced-motion`. Fix: per-component `useReducedMotion()` (pattern in `blur-text.tsx:17,28-40`): render static indicator / final dashoffset / plain list when reduced. Alternatively export a `MotionProvider` from the barrel and document it as required. |
| 5 | `magnetic-button.tsx:33,40-41` | Motion | **P1** | Pointer-tracked `translate()` offset updates on every `onMouseMove` with no reduced-motion or coarse-pointer check; under reduced-motion the button keeps chasing the cursor (inline transition is collapsed by CSS, but the displacement itself remains). Fix: early-return in `onMove` when `matchMedia("(prefers-reduced-motion: reduce)")` matches; also skip on `(pointer: coarse)`. |
| 6 | `status-indicator.tsx:50,54-55` + `agent-crew.tsx:62`, `agent-roster.tsx:41`, `agent-tree.tsx:93` | A11y / color-only | **P1** | With `showLabel={false}` the component is an empty `role="status"` live region whose only signal is a colored `aria-hidden` dot — status (“running” vs “error” vs “idle”) is conveyed by color alone in those three internal usages; neighbouring name/role text does not include the status word. Fix in the component: when `showLabel` is false, still render `<span className="sr-only">{label ?? DEFAULT_LABELS[resolved]}</span>` (or `aria-label` on the outer span) — keeps the compact visual, restores the name. |
| 7 | `drawer.tsx:73` | Hygiene / design law | **P1** | Overlay uses `bg-black/10` + `supports-backdrop-filter:backdrop-blur-xs` — the only glassmorphism in the library, against AGENTS.md §1/§6, and bypasses the `bg-overlay` token. (Same line also carries raw `cubic-bezier(0.32,0.72,0,1)` — finding 9.) Fix: `bg-overlay`, delete the `supports-backdrop-filter:*` class. |
| 8 | `count-up.tsx:23,25` | Motion | P2 | rAF counter (1.4s default) has no reduced-motion check; CSS collapse cannot stop JS. Fix: if reduced, `setDisplay(value)` immediately and skip the loop. |
| 9 | `drawer.tsx:73,122,142`; `toast.tsx:38,63` | Hygiene / tokens | P2 | 5 raw `cubic-bezier` literals in components. `0.22,1,0.36,1` (drawer:122, toast:38, toast:63) is exactly `--ease-smooth` — replace with `var(--ease-smooth)`. `0.32,0.72,0,1` (drawer:73) and `0.45,1.005,0,1.005` (drawer:142, overshoot >1) have no token — either promote to new `--ease-*` tokens in `system02.css` or record an upstream-Base-UI waiver comment. |
| 10 | `context-menu.tsx:106`, `input-otp.tsx:33,56`, `native-select.tsx:27`, `toggle.tsx:9` | Hygiene / theming | P2 | 5 `dark:` class lines. With no `@custom-variant dark` in the project, Tailwind v4 resolves `dark:` from the OS media query, so these rules can apply inside the `.light` theme on dark-OS machines. The system is token-driven and dark-default; these utilities are also mostly redundant. Fix: delete the `dark:` classes (rely on tokens). `chart.tsx:8` `dark: ".dark"` is a Recharts theme key — the app never applies `.dark`, so that theme entry is dead; remove or map to the real theme class. |
| 11 | `toggle.tsx:9`, `api-playground.tsx:56`, `drawer.tsx:181`, `empty.tsx:63`, `terminal.tsx:106` | Typography | P2 | Off-law `font-medium` on non-data text: generic toggle label (toggle:9), active method pill (api-playground:56), drawer title (drawer:181 — a heading slot; law says semibold headings or normal), empty-state title (empty:63), terminal command lines (terminal:106). Fix: `font-normal` (titles that are true headings → `font-semibold` per §3). Data uses at `chart.tsx:259` / `file-icon.tsx:34` are compliant. |
| 12 | `markdown-renderer.tsx:16`, `slide-artifact.tsx:34` | Typography | P2 | `font-semibold` outside display/section headings: inline `<strong>` in rendered body markdown (`:16`) and slide title rendered as `<p>` (`slide-artifact.tsx:34`). Heading uses at `markdown-renderer.tsx:87,89,91` are compliant. Fix: `font-normal` for `<strong>` (keep the element, drop the weight class) or accept a documented markdown exception; make the slide title an `h2/h3` with semibold, or demote to `font-normal`. Note: zero `font-bold` anywhere — this is polish, not a ban breach. |
| 13 | `radial-progress.tsx:34-75` (no role anywhere in file) | A11y / semantics | P2 | No `role="meter"`/`progressbar`, no `aria-valuenow/min/max`, and the visible numeric value text (`:70`) is not programmatically associated with `label` (`:74`). Value is still readable as plain text, hence P2 not P1 — but every sibling (`gauge`, `confidence-indicator`, `context-meter`) sets meter semantics. Fix: copy `gauge.tsx:19-23` (`role="meter"`, `aria-valuenow`, `aria-label={label ?? "…"}`). The rAF frame-flip at `:29` only triggers a CSS transition, so reduced-motion is already handled by the global collapse. |
| 14 | `treemap.tsx:40,47` | A11y | P2 | `role="img"` with `aria-label={title}` flattens all children; each tile’s label+value (`:55-58`) is hidden from AT and duplicated only in inaccessible `title` (`:47`). Fix: drop `role="img"` so tile text is readable, or add an sr-only list; keep `title` for sighted hover. |
| 15 | `token-budget.tsx:67-79` (bar `title` at `:69`) | A11y | P2 | Per-run bar values exist only as mouse `title` tooltips on plain `div`s; colour distinguishes over-limit bars. Mitigated by the textual summary (`:98-112`: AVG / MAX / LIMIT / “N OVER” in words, so not color-only for the headline). Fix: `role="img"` + `aria-label` per bar, or an sr-only run table. Low priority. |
| 16 | `segmented-control.tsx:54-60` (wrapper ring at `:47`) | A11y / focus | P2 | Buttons are `outline-none` with no per-button `focus-visible` ring; visibility relies on the wrapper’s `ring-2 ring-ring/50` toggled by bubbled focus events (`:43-47`). It works, but is below the §6 `ring-3` standard and the ring hugs the whole group. Fix: add `focus-visible:ring-3 focus-visible:ring-ring/50` to the button class (keep or drop the wrapper ring). |
| 17 | `sidebar.tsx:292-313` (`tabIndex={-1}` at `:300`) | A11y | P2 | `SidebarRail` toggle is mouse-only and has no focus ring; keyboard users use `SidebarTrigger` (`sidebar.tsx:258-265`, properly labelled `aria-label` icon-sm button). Acceptable as a supplementary pointer affordance — document it as such, or add `focus-visible:` styles and allow tabbing. No change strictly required. |
| 18 | `event-calendar.tsx:63` | A11y / sizing | P2 | “Today” text button uses `size="icon-sm"` (a square icon size) — the label renders but the variant is meant for icon-only content; risks squeeze/overflow at larger text scales. Fix: `size="sm"`. Its labelled siblings (`:60`, `:66`) are correct. |
| 19 | `streaming-text.tsx:25` | Motion | P2 | One-shot `matchMedia` check with no change listener: toggling the OS setting mid-stream keeps the interval running. `thinking-loader.tsx:28-32` shows the listener pattern. Minor. Also note `aria-live="polite"` (`:47`) with 2-char chunks every 14ms is chatty for SRs — consider `aria-live="off"` while streaming + final text on completion, but that is a product call, not filed as a defect. |
| 20 | `color-picker.tsx:74` | Hygiene / contrast | P2 | Active-preset check icon is `text-white` — near-invisible on light presets (`#e4e4e7`, `#a3e635`), rescued only by `drop-shadow`. Non-issue for state communication (button carries `aria-pressed`, `:69`), but visually weak. Fix: `text-background`/`mix-blend-difference` or a token check with shadow ring. The hex presets themselves (`:14-16,23,87`) are a sanctioned exception — a color picker must hold raw hex. |
| 21 | `chart.tsx:66` | Hygiene | P2 | `stroke='#ccc'` / `stroke='#fff'` attribute selectors hard-code hex to match Recharts’ internal SVG output. Functional necessity today; record as a waiver or switch to CSS custom-property-free selectors if Recharts allows. |
| 22 | `src/showcase/AgentRun.tsx:94`, `RunDashboard.tsx:89`; `Gallery.tsx:1090-1094`, `MicroBlocksSection.tsx:146-151`, `AuthScreen.tsx:22-26`, `AgentConsole.tsx:77-93` | Motion (showcase only) | P2 | Showcase demos use `animate-pulse` (×2) and unchecked `setInterval` loops (progress/radial/uptime/log-stream simulations). Not library code, and CSS pulse is collapsed globally; the radial/progress *components* they drive are token-tweened. Fix only if the showcase must itself be reduced-motion-perfect: gate the demo intervals on `matchMedia` like `thinking-loader`. `AgentConsole` already exposes a `running` toggle. |

### Verified passes (no finding)

- **No spring physics, no bounce, no `font-bold`** — the three hard AGENTS.md bans hold across
  all of `src/` (0 hits each). `easeSpring` is a tween curve token, not physics.
- **Icon-only buttons:** 31 `size="icon*"` sites, 0 missing accessible names. The three
  automated suspects are correct Base UI render-prop merges with `sr-only` text
  (`dialog.tsx:75`, `sheet.tsx:75` “Close”; `toast.tsx:118` `aria-label="Close toast"`;
  `message-scroller.tsx:110-112` sr-only scroll labels). `IconButton` requires its `label` prop.
- **Images/iframes:** both `<img>` sites require `alt`; the one `<iframe>` has `title`.
- **Custom `role="button"`:** both instances (`file-upload`, `flip-card`) are fully keyboard-
  operable with visible focus rings. `resizable-panels` separator (`role="separator"`,
  `aria-valuenow/min/max`, `tabIndex=0`, focus ring) is likewise complete.
- **Progress semantics:** 8 components set `meter`/`progressbar` correctly; `Gauge`
  (`gauge.tsx:19-23`) is the reference implementation.
- **Reduced-motion exemplars:** `thinking-loader` (listener + gated intervals), `streaming-text`
  (snap-to-complete), `blur-text` (`useReducedMotion`), `back-to-top` (click-time check).
- **CSS motion:** aurora is properly gated behind `no-preference` (`system02.css:584`);
  marquee/breathe/shimmer/spinner are all neutralised by the global collapse (`:768-774`) —
  marquee additionally pauses on hover (`:728-730`) and duplicates content with
  `aria-hidden` on the copy (`marquee.tsx:23`).
- **Hygiene:** 0 `TODO`/`FIXME`/`console.log`; 0 palette utilities (`bg-neutral-*` etc.);
  `color-mix` usages are all token-derived. `LatencyIndicator`, `TokenBudget` summary,
  `GuardrailStatus` all pair colour with text labels/values (not color-only).

## Recommended fix batch (ordered)

1. **Carousel a11y trio** (`carousel.tsx`): `inert` on inactive slides (`:60`); dots get
   ≥24px hit area + `focus-visible:ring-3` (`:89-99`); autoplay gated on reduced-motion with a
   visible pause/play button and focus-within pause (`:22-29,46-47`). One file, closes findings 1–3.
2. **`StatusIndicator` sr-only label** (`status-indicator.tsx:38-55`): render the resolved label
   as `sr-only` text when `showLabel={false}`. One-line-class change; fixes `agent-crew:62`,
   `agent-roster:41`, `agent-tree:93` simultaneously (finding 6).
3. **Drawer law compliance** (`drawer.tsx:73`): `bg-black/10` → `bg-overlay`; delete
   `supports-backdrop-filter:backdrop-blur-xs`; tokenise the two non-smooth beziers or waive
   with a comment (`:73,122,142`; toast duplicates at `toast.tsx:38,63`) (findings 7, 9).
4. **`useReducedMotion` in the 4 motion components** (`tabs.tsx:116`, `segmented-control.tsx:69`,
   `sparkline.tsx:39,46`, `agent-activity-stream.tsx:21`): static fallbacks, following
   `blur-text.tsx:17,28`. Decide first whether the library should instead export/document a
   required `MotionConfig` provider — component-level checks are more robust for consumers.
5. **JS reduced-motion gates:** `magnetic-button.tsx:33` (early-return on reduced/coarse) and
   `count-up.tsx:23` (snap to value) (findings 5, 8).
6. **Delete the 5 `dark:` class lines** (`context-menu.tsx:106`, `input-otp.tsx:33,56`,
   `native-select.tsx:27`, `toggle.tsx:9`) and the dead `dark: ".dark"` key (`chart.tsx:8`) (finding 10).
7. **Meter semantics for `RadialProgress`** (`radial-progress.tsx:34-75`): copy `gauge.tsx:19-23` (finding 13).
8. **Typography sweep:** `font-medium` → `font-normal` (or semibold for true headings) at
   `toggle.tsx:9`, `api-playground.tsx:56`, `drawer.tsx:181`, `empty.tsx:63`,
   `terminal.tsx:106`; resolve `markdown-renderer.tsx:16` / `slide-artifact.tsx:34` semibold
   (finding 11, 12).
9. **Small a11y polish:** treemap `role="img"` removal/sr-only list (`treemap.tsx:40`);
   token-budget bar labels (`token-budget.tsx:69`); segmented-control per-button focus ring
   (`segmented-control.tsx:60`); event-calendar “Today” `size="sm"` (`event-calendar.tsx:63`);
   color-picker check contrast (`color-picker.tsx:74`) (findings 14–16, 18, 20).
10. **Optional/showcase-only:** gate demo intervals + `animate-pulse` in showcase files
    (finding 22); document `SidebarRail` as pointer-supplementary (`sidebar.tsx:292-313`,
    finding 17); add a streaming-text matchMedia listener (finding 19).
