# Run Timeline

A live agent-run timeline: ticking clock and status pill, a dotted track whose segments solidify as steps complete, a floating caption riding the playhead, and an auto-scrolling steps list with durations.

## When to use

- Use it to show a multi-step agent run executing over time — research, tie-outs, report builds — especially when steps complete one after another.
- Do not use it for a single determinate upload (use Progress), a static stage overview (use Stage Tracker), or an append-only event feed with no running step (use Agent Activity Log).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/run-timeline
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Easy setup (autoplay)

Pass `steps` and `autoplay` — the component runs itself: clock ticks, the playhead sweeps the dotted track, completed segments solidify, captions crossfade per step, and the steps list checks rows off with their durations.

```tsx
import { RunTimeline } from "@kumi/ui/run-timeline"

export function TieOutRun() {
  return (
    <RunTimeline
      title={<>Q1 FY26 review <span className="text-muted-foreground">/ Tie-out</span></>}
      subtitle="Costco · started at 09:08:01 by Maya"
      startedAt="09:08:01"
      autoplay
      loop
      steps={[
        { id: "draft", label: "Read the review draft", detail: "Review v3, 6 pages, 41 figures", seconds: 1.1 },
        { id: "filing", label: "Read the 10-Q", detail: "Quarter to 23 Nov 2025, 4 tables", seconds: 1.6 },
        { id: "matched", label: "Matched each figure to its line", detail: "41 of 41 figures have a source line", seconds: 2.4 },
        { id: "tieout", label: "Tie-out", detail: "Sign-off pack ready for review", seconds: 1.2 },
      ]}
    />
  )
}
```

Each step's `seconds` is its autoplay dwell *and* its width on the track. Steps without `seconds` use `stepMs` (default 1400ms). Add `loop` for a living showcase that restarts after a beat.

## Controlled setup

Drive it from your own run state with `current` + `progress` (0..1 within the active step). The component renders the same animation without owning a clock:

```tsx
<RunTimeline steps={steps} current={activeIndex} progress={withinStep} startedAt="09:08:01" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `RunTimelineStep[]` | `—` | Steps in order. Empty renders nothing. |
| `title` | `ReactNode` | `—` | Card title. Pass a fragment to mute a trailing segment. |
| `subtitle` | `ReactNode` | `—` | Muted line under the title. |
| `current` | `number` | `—` | Controlled active step index (0-based). |
| `progress` | `number` | `—` | Controlled progress within the active step, 0..1. |
| `autoplay` | `boolean` | `false` | Advance steps automatically (uncontrolled). Never starts under reduced motion. |
| `stepMs` | `number` | `1400` | Autoplay dwell per step when a step has no `seconds`. |
| `loop` | `boolean` | `false` | Restart from the first step after finishing (autoplay). |
| `startedAt` | `string` | mount time | Clock start as `"HH:MM:SS"`; axis ticks derive from it. |
| `status` | `"running" \| "done" \| "stopped" \| "idle"` | derived | Controlled status pill. |
| `footNote` | `ReactNode` | `"The run goes on if you leave this page."` | Footer note. |
| `showStop` | `boolean` | `true` | Show the Stop button while running. |
| `onStop` | `() => void` | `—` | Fired when Stop is pressed. |
| `onFinish` | `() => void` | `—` | Fired once when autoplay reaches the end. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet for embedding. |
| `size` | `"sm" \| "md"` | `"md"` | Density. |
| className | string | — | Merged after the component classes |

### Step fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable step identity. |
| `label` | `string` | `—` | Step title (caption + list row). |
| `detail` | `string` | `—` | Secondary line in the steps list. |
| `duration` | `string` | derived | Display duration once done, e.g. `"1.1 s"`. |
| `seconds` | `number` | `stepMs / 1000` | Autoplay dwell and track weight. |

## Variants

- `variant="quiet"` drops the card chrome so the timeline can sit inside another surface.
- `size` adjusts density only; playback semantics are identical at every size.

## Accessibility

- The track exposes `role="progressbar"` with `aria-valuemin/max/now` in steps and a human-readable `aria-valuetext` (`"2 of 6 finished"`).
- The steps list carries the same meaning in text: completed rows show their duration, the active row shows a `Working` pill — state is never conveyed by colour alone.
- All motion (caption crossfade, playhead sweep, list auto-scroll) collapses under `prefers-reduced-motion`, and autoplay never starts for reduced-motion users (the first step renders active instead).
- Counts and the clock use `font-dotmatrix` with tabular figures; body text stays `font-normal`.

## Do / Don't

- Do set `startedAt` when your run has a real start time — the axis ticks and header clock derive from it.
- Do let `seconds` reflect real step costs; track weights and dwell stay honest.
- Don't drive `current`/`progress` from a rAF loop in your app *and* set `autoplay` — pick one owner of the clock.
- Don't use it for static checklists with no running step (use Task Checklist).
