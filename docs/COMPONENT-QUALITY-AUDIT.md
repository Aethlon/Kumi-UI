# Component Quality Audit — vs shadcn/ui + AffectUI

**Date:** 2026-12-09 · **Mode:** read-only source audit (no code files edited) ·
**Sample:** 28 components (see table) spanning form controls, overlays/navigation,
data display/viz, and chat/AI surfaces · **Overall mean: 3.18 / 5**

> Snapshot note: `src/components/ui/input.tsx` was edited by a parallel session
> at 00:15:54 during this audit (new brand-gradient focus sweep, `input.tsx:18`).
> It was re-read and is scored as found at that time; all other line references
> were re-grepped immediately before writing.

## Benchmarks

| Benchmark | Bar it sets |
|---|---|
| **shadcn/ui** | Complete state matrix (default/hover/focus/disabled/invalid/selected), consistent sizing scale across primitives, per-variant docs demos, composable controlled/uncontrolled APIs (Radix/Base UI passthrough). |
| **AffectUI** | Dense realistic data, contextual chrome (avatars, risk badges, kbd hints, meta rows), morphing resolved states, choreographed motion inside the component, not just inherited from a popup primitive. |

## Rubric (1–5 each)

- **States** — default/hover/focus-visible/disabled plus loading, error, and
  selected/checked/open/active where the component has them.
- **Motion** — enter/exit + hover physics using System 02 eased tweens
  (`system02.css:380-390`); panels that only inherit a primitive's animation score ≤3.
- **Detail** — richness vs the AffectUI equivalent: extra chrome, realistic
  structured data slots, secondary readouts.
- **Visibility** — contrast and sizing at the shipped `font-size: 112.5%` base
  (`system02.css:481`, so 1rem = 18px; `text-xs` = 13.5px, `text-sm` = 15.75px,
  `h-8` = 36px, `h-9` = 40.5px). Penalizes <12px effective text, alpha-reduced
  text, and sub-36px targets.
- **API** — controlled + uncontrolled support, sensible defaults, shadcn-parity
  composition, no required knowledge of internals.

## Summary table (n = 28)

| Component | States | Motion | Detail | Visibility | API | Avg | Top gap |
|---|---:|---:|---:|---:|---:|---:|---|
| button | 4 | 5 | 3 | 3 | 5 | 4.0 | No loading state; destructive is monochrome-identical to secondary (`button.tsx:19-20`, `system02.css:124,127`) |
| input | 5 | 4 | 2 | 3 | 4 | 3.6 | Bare primitive, single height; light-mode brand-gradient focus text ≈3.7:1 (`input.tsx:18`) |
| select | 4 | 5 | 3 | 4 | 5 | 4.2 | No loading/empty/search states (`select.tsx:59-99`) |
| combobox | 2 | 2 | 2 | 3 | 2 | 2.2 | `string[]`-only items; no async/multiple/grouping/open control (`combobox.tsx:15-24`) |
| slider | 3 | 4 | 2 | 2 | 3 | 2.8 | 12px thumb, no value readout; uncontrolled fallback renders 2 thumbs (`slider.tsx:13-17,44`) |
| switch | 4 | 4 | 1 | 3 | 4 | 3.2 | Bare primitive; px sizes (32×18.4 / 24×14) don't scale with rem base (`switch.tsx:17`) |
| dialog | 3 | 4 | 3 | 4 | 4 | 3.6 | One fixed size `sm:max-w-sm`, no size variants (`dialog.tsx:56`) |
| tooltip | 3 | 4 | 2 | 3 | 4 | 3.2 | `delay = 0` default = jitter; `text-xs` on low-separation `bg-secondary` (`tooltip.tsx:8,53`) |
| sidebar | 5 | 3 | 4 | 4 | 5 | 4.2 | Width transitions use `ease-linear`, off-token (`sidebar.tsx:213,225`) |
| command | 4 | 2 | 3 | 3 | 4 | 3.2 | Input removes its own focus ring (`command.tsx:73`); no loading state |
| toast | 4 | 5 | 3 | 3 | 3 | 3.6 | Error icon uses `--destructive` = smoke, same hue as info in dark (`toast.tsx:154-158`) |
| data-table | 2 | 2 | 2 | 3 | 2 | 2.2 | Rows limited to string-or-number values; state fully internal, no render/format/selection (`data-table.tsx:16-23,38-41`) |
| calendar (+ DatePicker) | 4 | 3 | 3 | 2 | 4 | 3.2 | Outside/disabled days at `opacity-30` ≈1.7:1 (`calendar.tsx:48-49`); popover doesn't close on select (`calendar.tsx:92-97`) |
| date-range-picker | 3 | 3 | 3 | 3 | 4 | 3.2 | Single month, no presets/min/max/disabled (`date-range-picker.tsx:72-79`) |
| chart | 3 | 3 | 4 | 3 | 4 | 3.4 | Theme map targets `.dark`, a selector this system never emits (`chart.tsx:8`); no empty/loading |
| context-meter | 2 | 4 | 3 | 3 | 3 | 3.0 | Warning threshold hardcoded ≥80%, one tier only (`context-meter.tsx:28`) |
| sparkline | 2 | 5 | 1 | 3 | 2 | 2.6 | Draw-only: no end dot, hover readout, or value labels (`sparkline.tsx:30-60`) |
| gauge | 2 | 3 | 2 | 4 | 2 | 2.6 | 0–100 hardcoded; no ticks, zones, min/max, or formatter (`gauge.tsx:12-14`) |
| message-scroller | 4 | 5 | 3 | 4 | 4 | 4.0 | No unread count / "new messages" pill on the scroll button (`message-scroller.tsx:82-117`) |
| bubble | 3 | 4 | 3 | 3 | 4 | 3.4 | `s02-pop-in` on every bubble replays on remount/stream reorder (`bubble.tsx:19`); no avatar/name/time chrome |
| prompt-composer | 3 | 2 | 4 | 2 | 4 | 3.0 | Textarea focus is invisible (no `focus-within` ring on the card) (`prompt-composer.tsx:55-58,77`) |
| model-picker | 4 | 3 | 4 | 1 | 5 | 3.4 | Richest AI picker, but labels at `text-[0.6rem]` = 10.8px (`model-picker.tsx:34,37`) |
| agent-card | 2 | 3 | 2 | 3 | 3 | 2.6 | Hover lift on a non-interactive `div` implies clickability (`agent-card.tsx:31-36`); meta is one free string |
| tool-call | 4 | 4 | 3 | 3 | 3 | 3.4 | Open state uncontrolled only; no copy/retry on args/result (`tool-call.tsx:31,44`) |
| approval-card | 3 | 2 | 4 | 3 | 3 | 3.0 | Morph exists but is instant-swap; Undo doesn't notify parent (`approval-card.tsx:46-75`) |
| terminal | 3 | 2 | 5 | 3 | 3 | 3.2 | Dense chrome, but prompt/cursor imply input it doesn't accept (`terminal.tsx:115-121`) |
| code-block | 2 | 3 | 2 | 3 | 3 | 2.6 | Copy button vanishes when no filename/language (`code-block.tsx:51-77`); clipboard failure is silent (`:36-38`) |
| diff-viewer | 2 | 1 | 3 | 3 | 3 | 2.4 | No split view/copy; +/− counts hidden without a filename (`diff-viewer.tsx:49-57`) |

Scores were computed from the table above (28 rows × 5 dimensions = 140 scores);
means below are arithmetic means of those cells.

## Family & dimension averages

| Family | n | States | Motion | Detail | Visibility | API | **Mean** |
|---|---:|---:|---:|---:|---:|---:|---:|
| Form controls (button, input, select, combobox, slider, switch) | 6 | 3.67 | 4.00 | 2.17 | 3.00 | 3.83 | **3.33** |
| Overlays & navigation (dialog, tooltip, sidebar, command, toast) | 5 | 3.80 | 3.60 | 3.00 | 3.40 | 4.00 | **3.56** |
| Data display & viz (data-table, calendar, date-range-picker, chart, context-meter, sparkline, gauge) | 7 | 2.57 | 3.29 | 2.57 | 3.00 | 3.00 | **2.89** |
| Chat & AI surfaces (message-scroller, bubble, prompt-composer, model-picker, agent-card, tool-call, approval-card, terminal, code-block, diff-viewer) | 10 | 3.00 | 2.90 | 3.30 | 2.80 | 3.50 | **3.10** |
| **All sampled** | **28** | **3.18** | **3.36** | **2.82** | **3.00** | **3.54** | **3.18** |

- **Strongest family: Overlays & navigation (3.56)** — sidebar/toast/dialog are
  close to shadcn parity with System 02 motion layered on top.
- **Weakest family: Data display & viz (2.89)** — states are the drag (2.57):
  most viz components have exactly one visual state and no loading/empty/error.
- **Weakest dimension overall: Detail density (2.82)** — the AffectUI gap.
  Strongest: API ergonomics (3.54) where Base UI passthrough is kept.

### Evidence highlights behind the scores

- **Motion ceiling is file-local, not systemic.** Where motion is authored in
  the component it scores 5: button sheen + icon nudge (`button.tsx:7,12`),
  select menu-in/out + staggered list + check-pop (`select.tsx:87,93,133`),
  toast stacked scale/peek/swipe (`toast.tsx:36-50`), sparkline path draw
  (`sparkline.tsx:46-59`). Where motion is only inherited from the primitive
  (command list, date pickers, dictation-grade chat surfaces) it scores 2–3.
- **Strongest AffectUI-class components:** `model-picker` (provider, price,
  quality/speed mini-bars, extended-thinking switch, dual controlled state —
  `model-picker.tsx:29-49,162-190`), `terminal` (traffic dots, tab pill,
  branch pill, exit code, line count — `terminal.tsx:67-143`), `approval-card`
  concept (risk badge + morph-to-resolved + Undo — `approval-card.tsx:46-115`),
  `prompt-composer` slots (attachments/left/right/footer — `:60,79-95`).
- **Weakest vs shadcn parity:** `combobox` (see Top 10 #1), `data-table`
  (custom mini-table instead of a TanStack-style column API; the underlying
  `table.tsx:52-63` actually has richer row states — hover/selected — than
  `data-table` exposes), and `slider`'s two-thumb fallback (`slider.tsx:13-17`:
  with neither `value` nor `defaultValue`, `_values` is `[min, max]`).
- **Chart theme bug (load-bearing):** `chart.tsx:8` maps themes as
  `{ light: "", dark: ".dark" }`, but this system themes via `:root` (dark),
  `.light`/`[data-theme="light"]`, and `.dim` (`system02.css:107,176,253`).
  Nothing ever adds `.dark`, so any `theme: { dark: … }` color in a
  `ChartConfig` never applies, and light values apply in dark mode too.

## Top 10 upgrade opportunities (ranked)

1. **Combobox: rebuild as a real Base UI combobox** — object items
   (`{value,label,…}`), `multiple`, grouping, async `loading` skeleton,
   controlled `open`/`onOpenChange`, custom filter, exit animation.
   Today: `items: string[]` only (`combobox.tsx:16`), popup has enter-only
   motion (`:58`), no scroll buttons or disabled items.
2. **Data-table: column-definition API + controlled state** — replace
   `Record<string, string | number>` (`data-table.tsx:23`) and the
   label/sortable-only columns (`:16-21`) with TanStack-style defs
   (render/format/align/className), controlled sort/page/filter, row
   selection, and a loading skeleton row set. Internal state is currently
   hardcoded (`:38-41`), so consumers cannot persist or server-drive it.
3. **Visibility sweep** — raise every sampled `text-[0.6rem]`/`text-[0.65rem]`
   muted label to ≥`text-xs`, and replace alpha placeholders with solid
   muted-foreground. Worst sites: `model-picker.tsx:34,37,122,149`,
   `terminal.tsx:76,126,130`, `agent-card.tsx:58`, `tool-call.tsx:56`,
   `prompt-composer.tsx:92`. (Detail in Visibility pass below.)
4. **Button loading state + destructive differentiation** — add a
   `loading` prop (spinner + `aria-busy`, size-stable). Separately, split the
   dark destructive token from muted-foreground: both are `--s02-smoke`
   (`system02.css:124,127`), so destructive buttons (`button.tsx:19-20`),
   error toasts (`toast.tsx:156`), and `aria-invalid` rings read as neutral
   in dark mode. One token change fixes all three.
5. **Approval-card: controlled + async + choreographed morph** — accept
   `value`/`onStateChange` and `onUndo` (Undo at `:65-73` currently resets
   only local state; the parent is never told). Add a pending-approval
   (in-flight, buttons disabled) state to prevent double-submit (`:108-115`),
   kbd hints (`Deny Esc`, `Approve Ctrl↵` — the AffectUI reference in
   `docs/REFERENCE-ANALYSIS.md:24-28`), and a height/layout transition so the
   resolved morph (`:46-75`) animates instead of swapping instantly.
6. **Prompt-composer: visible focus + disabled/error states** — add
   `focus-within` ring/shadow on the card (`prompt-composer.tsx:55-58`; the
   textarea itself is `outline-none` with no replacement at `:77`), a
   `disabled` prop (today only the send button disables, `:87`), and an
   error treatment. Keyboard users currently get caret-only focus feedback.
7. **Calendar contrast + DatePicker behaviour** — outside/disabled days use
   `opacity-30` over an already-muted day color (`calendar.tsx:43,48-49` ≈
   1.7:1, see below): switch to solid muted-foreground for outside days.
   `DatePicker` (`:63-97`) never closes its popover on select and is
   controlled-only (no `defaultValue`); `date-range-picker` already shows the
   fix pattern with its Done button (`date-range-picker.tsx:94-96`).
8. **Chart: fix theme selector + empty/loading states** — remap
   `THEMES` (`chart.tsx:8`) to this system's `.light`/`.dim`/`[data-theme]`
   selectors (see evidence note above), and add an empty-data placeholder so
   `payload` absence doesn't silently blank the container (`:187-189`).
9. **Slider: thumb target, value readout, fallback fix** — thumb is
   `size-3` (13.5px visual, `slider.tsx:44`) on an `h-1` track (`:33`); grow
   the visual thumb (keep the `after:-inset-2` hit area), add an optional
   value label/tooltip on drag, and fix the `[min, max]` two-thumb fallback
   (`:13-17`) to a single-value default.
10. **Code/diff chrome parity** — `code-block`: render the copy button even
    without filename/language (`code-block.tsx:51`), surface clipboard
    failures instead of swallowing them (`:36-38`), add wrap toggle.
    `diff-viewer`: show +/− counts without a filename (`diff-viewer.tsx:49-57`),
    add copy and a split/unified toggle. Runner-up in the same pass:
    agent-card needs real actions (pause/stop/menu) instead of hover-lift on
    a `div` (`agent-card.tsx:31-36`).

*Runners-up:* sparkline end-dot + hover crosshair/readout
(`sparkline.tsx:30-60`); gauge min/max/ticks/coloured zones
(`gauge.tsx:12-14`); context-meter configurable thresholds + segment popover
instead of `title=` (`context-meter.tsx:28,51`); toast duration progress bar
and a tinted error icon (token fix in #4 covers the icon); select
loading/empty rows; model-picker search + provider grouping for long lists;
message-scroller unread badge on the scroll-to-end button.

## Visibility pass

Baseline math (computed from `system02.css` primitives, WCAG relative
luminance): solid `--muted-foreground` is **fine** — dark smoke `#a1a1aa`
(`system02.css:48,124`) on abyss `#09090b` = **7.76:1**, on card = 7.18:1, on
muted = 6.55:1; light slate `#3f3f46` (`:56,194`) on paper = 9.67:1. The risks
are all in alpha reductions and sub-12px sizes layered on top of it. Every
step of alpha costs roughly a third of the contrast:

| Treatment | Effective contrast (dark) | Verdict |
|---|---:|---|
| solid muted-foreground | 6.5–7.8 : 1 | Passes AA |
| `…/70` (e.g. `placeholder:text-muted-foreground/70`) | ≈4.1–4.2 : 1 | Fails AA for small text (needs 4.5) |
| `…/60` | ≈3.3–3.4 : 1 | Fails AA |
| `…/35` | ≈1.9 : 1 | Illegible |
| `opacity-30` over muted text | ≈1.7 : 1 | Illegible |

### Findings (sampled files only)

1. **Sub-12px effective text** (`text-[0.6rem]` = 10.8px, `text-[0.65rem]` =
   11.7px at the 112.5% base, all in muted-foreground/OpenMono):
   `model-picker.tsx:34,37,122,149` (quality/speed labels, provider, count),
   `terminal.tsx:76,126,130` (tab pill, branch, exit/lines footer),
   `agent-card.tsx:58` (meta), `tool-call.tsx:56` (status label),
   `approval-card.tsx:92` (risk badge), `code-block.tsx:59` (language),
   `prompt-composer.tsx:92` (footer). Solid-muted contrast passes, but at
   10.8px OpenMono with tracking-widest these are the first thing to fail at
   arm's length / on low-DPI displays. Floor them at `text-xs` (13.5px).
2. **Alpha placeholders:** `input.tsx:18` (`placeholder:text-muted-foreground/60`,
   and `/35` in the `aria-invalid` focus path = 1.9:1), `combobox.tsx:41` and
   `prompt-composer.tsx:77` (`/70` ≈ 4.1:1). Placeholders are secondary to
   real labels, but at `/60`–`/35` they under-read as disabled fields.
3. **Compounded dimming:** calendar day buttons start at
   `text-muted-foreground` (`calendar.tsx:43`) and outside/disabled days add
   `opacity-30` (`:48-49`) → ≈1.7:1 for dates that are still clickable in
   day-picker range selection. Also: `code-block.tsx:88` and
   `diff-viewer.tsx:73,76` line numbers at `text-muted-foreground/60`
   (decorative/`aria-hidden`, lower severity), `tool-call.tsx:22` pending dot
   at `bg-muted-foreground/50`, `command.tsx:78` search icon `opacity-50`.
4. **New light-mode risk in input focus:** the gradient sweep added at
   `input.tsx:18` flips focused text to `text-brand-foreground`. In light
   theme that is white on `--brand` (teal-deep `#0d9488`, `system02.css:223-224`)
   ≈ **3.74:1** — fails AA for `text-sm`; placeholder at `brand-foreground/60`
   ≈ 2.3:1. Dark mode is fine (teal-ink on teal ≈ 7.6:1). The gradient also
   departs from the System 02 "aurora is the only gradient" law — worth a
   deliberate exception note or a revert to the solid brand shadow.
5. **Small targets at 112.5%:** button `xs`/`icon-xs` = 27px
   (`button.tsx:26,30-31`), combobox clear/trigger `size-6` = 27px
   (`combobox.tsx:45,51`), slider thumb visual 13.5px with ≈31.5px hit area
   (`slider.tsx:44`), calendar day button 36px (`calendar.tsx:43`). None reach
   the common 44px guidance; the rem-based ones at least scale with the base.
6. **px-hardcoded sizes bypass the rem scale:** switch dimensions are literal
   px (`switch.tsx:17`: 32×18.4px default, 24×14px sm) — raising
   `html { font-size }` to 125% enlarges text but not the switch. Convert to
   rem (`w-8`, `h-[1.15rem]`, …) like sidebar widths (`sidebar.tsx:28-30`).
7. **Not a problem (checked):** `foreground/80` command items
   (`command.tsx:151`) ≈ 11.5:1 on abyss — hierarchy treatment, not a contrast
   failure. Disabled `opacity-50` treatments are conventional and WCAG-exempt,
   though pairing them with `pointer-events-none` gives no discoverable reason.

## Verification

- Table row count = **28**, matching the stated sample size; family counts
  6 + 5 + 7 + 10 = 28.
- Dimension means recomputed from the table: States 3.18, Motion 3.36,
  Detail 2.82, Visibility 3.00, API 3.54; overall mean **3.18 / 5**
  (445 points / 140 scores).
- Strongest family: Overlays & navigation (3.56). Weakest: Data display & viz
  (2.89). Weakest dimension: Detail density (2.82). Strongest: API (3.54).
- Contrast ratios computed from `system02.css` hex primitives (dark:
  `--s02-abyss #09090b`, `--s02-ash #141416`, `--s02-charcoal #1d1d22`,
  `--s02-smoke #a1a1aa`; light: `--s02-paper #f6f6f7`, `--s02-slate #3f3f46`,
  `--s02-teal-deep #0d9488`).
