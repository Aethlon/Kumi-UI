# Video Preview

A 16:9 video preview panel with an offline-safe tonal thumbnail, a big
play/pause control, seekable progress with dotmatrix time readouts, and
mute/fullscreen icon buttons. Playback is **simulated** against an
internal elapsed timer — no external video file is fetched, so it is safe
to preview generated clips anywhere.

## Installation

```bash
npx shadcn@latest add @kumi/video-preview
```

## Usage

```tsx
import { VideoPreview } from "@kumi/ui/video-preview"

export function ClipPreview() {
  return (
    <VideoPreview
      title="Agent run replay — takeoff"
      meta="MP4 · 1280×720"
      posterLabel="Scene 04 · 1280×720"
      duration={96}
      defaultTime={12}
      onPlayingChange={(playing) => console.log(playing)}
      onSeek={(seconds) => console.log(seconds)}
      onMutedChange={(muted) => console.log(muted)}
    />
  )
}
```

Pass `playing` / `muted` to control state yourself, or omit them for
uncontrolled playback. `children` layers custom poster content under the
play control on the thumbnail.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Generated clip preview"` | Title below the thumbnail |
| `meta` | string | — | Dotmatrix meta beside the title, e.g. `MP4 · 1280×720` |
| `badge` | string | derived | Status badge; defaults to Preview / Playing / Ended |
| `posterLabel` | string | `"1280×720 · 16:9"` | Dotmatrix label on the tonal thumbnail |
| `duration` | number | `96` | Clip length in seconds (the simulated clock) |
| `defaultTime` | number | `0` | Initial elapsed seconds, clamped to `duration` |
| `playing` / `defaultPlaying` | boolean | `false` | Controlled / initial playing state |
| `onPlayingChange` | `(playing: boolean) => void` | — | Play toggle and end-of-clip events |
| `muted` / `defaultMuted` | boolean | `false` | Controlled / initial muted state |
| `onMutedChange` | `(muted: boolean) => void` | — | Mute toggle events |
| `onSeek` | `(seconds: number) => void` | — | Fires after click or keyboard seek |
| `onFullscreen` | `() => void` | — | Replaces the built-in `requestFullscreen()` attempt on the thumb |
| `variant` | `"default" \| "quiet"` | `"default"` | Matte card panel, or borderless embedded panel |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Max-width cap (`max-w-sm/md/lg`); always fluid below it |
| `className` | string | — | Merged after the component classes |

## Variants

- **default** — ash card surface (`bg-card`, hairline `border-border/35`,
  `rounded-2xl`) for standalone placements.
- **quiet** — transparent, borderless panel for embedding inside an
  already-framed stage.

Sizes cap the width only; at 390px the panel is full-width and the title
truncates rather than wrapping the controls.

## Accessibility

- The centre control is a real button labelled **Play preview** /
  **Pause preview** with `aria-pressed`; mute likewise exposes
  `aria-pressed` and flips its label (Mute / Unmute preview).
- Progress is a focusable `role="slider"` (`aria-valuemin/max/now/text`
  as `MM:SS of MM:SS`). Click seeks by position; `←` / `→` seek ±5s,
  `Home` / `End` jump to the ends.
- Elapsed/total time is rendered in `font-dotmatrix` with tabular
  numbers, and a visible `focus-visible:ring-3` ring is kept on every
  control.
- Playback stops at the end of the clip (`Ended` badge); pressing play
  again restarts from `00:00`.

## Motion

- Progress, badge dot, and equalizer bars use eased tweens only
  (`--ease-snappy`, 150–250ms) — no spring physics.
- The decorative equalizer/breathe animation runs only while playing
  and is disabled under `prefers-reduced-motion`; the functional clock
  still advances because the user explicitly pressed play.

## When to use

- Previewing a generated or uploaded clip before opening the full player.
- Showing clip status (preview / playing / ended), duration, and format
  meta in one compact panel.

## When not to use

- Real media playback with audio tracks, captions, or scrub previews —
  use a dedicated player; this panel simulates the clock offline.
- Text-only artifacts with no visual surface — a plain card is enough.

## Related

- [`button`](#/docs/button) — the play, mute, and fullscreen controls
- [`badge`](#/docs/badge) — the status badge on the thumbnail
- [`progress`](#/docs/progress) — the seekable progress line
