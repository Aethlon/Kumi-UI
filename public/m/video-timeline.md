# Video Timeline

An edit timeline for generated and assembled sequences: a dotmatrix time ruler, stacked clip tracks colored by semantic reactive tokens, a playhead you can play, drag-scrub or slider-scrub, per-clip in/out trimming, and zoom that changes tick density. The canvas scrolls horizontally inside its own container, so it never overflows the page at 390px.

## When to use

- Use it when a generative workflow produces a sequence (clips, titles, audio stems) that a person should review, trim or reorder in time.
- Do not use it for a single media preview — use a player for that — or for project/task timelines with calendar semantics.

## Install

```tsx
import { VideoTimeline } from "@kumi/ui/video-timeline"
```

Composes the `Button`, `Badge` and `Slider` primitives; see `registry.json` for the real dependency list.

## Usage

```tsx
<VideoTimeline
  title="Launch cut — draft 3"
  defaultPlayheadTime={4}
  tracks={[
    {
      id: "v1",
      label: "V1 · Video",
      kind: "video",
      clips: [
        { id: "hook", label: "Hook — crane", start: 0, end: 8, tone: "sky" },
        { id: "interview", label: "Interview A", start: 8, end: 18, tone: "brand" },
      ],
    },
    {
      id: "a1",
      label: "A1 · Audio",
      kind: "audio",
      clips: [{ id: "dialogue", label: "Dialogue", start: 0, end: 18, tone: "amber" }],
    },
  ]}
/>
```

Play advances the playhead (and stops at the end). Dragging on the ruler scrubs at the current zoom; the slider under the transport row is the keyboard path. Zoom buttons scale pixels-per-second and tighten the labelled tick interval (10s → 5s → 2s → 1s). Selecting a clip moves the playhead to its start and opens the inspector, where the in/out sliders trim the clip (minimum 0.5s, clamped to the timeline) and `onTrim` reports the new edges.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Timeline"` | Panel heading in the transport row |
| `tracks` | `VideoTimelineTrack[]` | — | Stacked lanes; each clip has `id`, `label`, `start`, `end`, optional `tone`/`kind` |
| `duration` | number | latest clip end, else 30 | Timeline length in seconds |
| `playheadTime` / `defaultPlayheadTime` | number | `0` | Controlled / initial playhead position |
| `onPlayheadChange` | `(time: number) => void` | — | Fires on play, scrub, skip and clip select |
| `selectedClipId` / `defaultSelectedClipId` | string \| null | first clip | Controlled / initial selection |
| `onClipSelect` | `(clip) => void` | — | Fires with the effective (post-trim) clip |
| `onTrim` | `(clipId, inPoint, outPoint) => void` | — | Fires when an in/out handle moves |
| `zoom` / `defaultZoom` / `onZoomChange` | number | `1` (range 0.5–4) | Timeline zoom multiplier |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface vs. transparent |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding, lane height and base px-per-second |
| `disabled` | boolean | `false` | Disables transport, scrub, zoom, clips and trims |

## Variants

Clip `tone` paints each segment with a reactive token (`brand`, `sky`, `emerald`, `amber`, `rose`, `violet`, `cyan`, `orange`, `muted`). The selected clip gains a crisp inset ring and visible in/out edge grips.

## Accessibility

- Playhead scrubbing is a real `Slider` (`role="slider"`, arrow keys, `aria-label="Scrub playhead"`); the ruler drag is a pointer enhancement mirrored by that slider.
- Clips are buttons with `aria-pressed` and time-range labels; clips and controls carry visible `focus-visible` rings.
- Playback is user-initiated only (no autoplay), the playhead transition is `motion-safe`, and reduced-motion users get no playhead tween.
- Ruler tick labels are `font-dotmatrix` data and are hidden from assistive tech; times are also announced by the slider and inspector readouts.

## Do / Don't

- Do pass stable clip/track ids and second-based `start`/`end` times; keep labels short enough to read at zoom 1.
- Do wire `onTrim`/`onPlayheadChange` if the surrounding editor must persist edits.
- Don't nest the timeline inside another horizontal scroller, and don't expect clip dragging between tracks — this component trims and selects, it does not re-sequence.
