# Audio Player Card

A fuller simulated player card: artwork thumb, title/artist, previous/play/next
transport, a seek slider, a volume slider, and a switch that expands the queue.
Playback is simulated state only — there is no real audio element.

## When to use

- Use it when a preview, demo, or generated artifact needs a believable player
  surface with transport and queue interactions.
- Do not use it as a production media player: wire real audio yourself through
  the controlled props and callbacks (`playing`, `position`, `volume`,
  `onTrackIndexChange`).

## Usage

```tsx
import { AudioPlayerCard } from "@kumi/ui/audio-player-card"

<AudioPlayerCard
  tracks={[
    { id: "1", title: "Night Drive", artist: "The North Loop", duration: 214 },
    { id: "2", title: "Half Light", artist: "June Park", duration: 187 },
  ]}
  defaultVolume={70}
  onTrackIndexChange={(index, track) => console.log(index, track?.title)}
/>
```

Each track is `{ id, title, artist, album?, duration, artworkSrc?, artworkAlt? }`
with `duration` in seconds. Without `artworkSrc` a music-note thumb is shown.

## Behaviour

- Play/pause, previous, and next update the simulated state; previous/next are
  disabled at the ends of the queue and reset the playhead to `0:00`.
- While playing, the playhead advances one second at a time. Reaching the end
  of a track moves to the next track; at the end of the queue playback stops.
- The seek slider (seconds) and volume slider (0–100) are controlled or
  uncontrolled, matching the transport props.
- The **Queue** switch expands a track list. Selecting a row jumps to that
  track and starts simulated playback; the current row is highlighted and
  badged `Now`.
- All state can be controlled (`trackIndex`, `playing`, `position`, `volume`,
  `queueOpen`) with `default*` props for uncontrolled use.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tracks` | `AudioPlayerTrack[]` | built-in queue | Tracks in play order; `[]` renders an empty state |
| `trackIndex` / `defaultTrackIndex` | `number` | `0` | Current track index, controlled or initial |
| `onTrackIndexChange` | `(index, track) => void` | — | Fired on transport and queue selection |
| `playing` / `defaultPlaying` | `boolean` | `false` | Simulated playback state |
| `onPlayingChange` | `(playing) => void` | — | Fired on play/pause toggle |
| `position` / `defaultPosition` | `number` | `0` | Playhead in seconds |
| `onPositionChange` | `(position) => void` | — | Fired on seek and while advancing |
| `volume` / `defaultVolume` | `number` | `70` | Volume 0–100 |
| `onVolumeChange` | `(volume) => void` | — | Fired when the volume slider moves |
| `queueOpen` / `defaultQueueOpen` | `boolean` | `false` | Queue list visibility |
| `onQueueOpenChange` | `(open) => void` | — | Fired when the queue switch toggles |
| `disabled` | `boolean` | `false` | Disables transport, sliders, queue rows and switch |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface (`default` adds the card shadow) |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and artwork size |
| `children` | `ReactNode` | — | Optional footer below the queue |

## Variants

- `variant`: `default` (ash card surface) or `quiet` (page background surface).
- `size`: `sm` (compact padding, 40px artwork), `md`, or `lg` (56px artwork).
  Elapsed/remaining times and the volume readout use `font-dotmatrix`.

## Accessibility

- Transport buttons are labelled `Play`/`Pause`, `Previous track`, and
  `Next track`; the playhead and volume sliders expose `Seek` and `Volume`
  labels and follow the Base UI slider keyboard contract (arrow keys move by
  one step).
- The queue toggle is a `switch` labelled `Queue`; queue rows are buttons
  labelled `Play <title> by <artist>` with `aria-current` on the active track.
- Focus rings stay visible on every control. The playing equaliser bars use
  the shared `s02-breathe` cue, which collapses under `prefers-reduced-motion`.
- Transport buttons and queue rows are at least 44px tall; queue rows tint on
  hover/focus/press, never hover-only.
- The queue reveals with the menu-panel tier (`s02-menu-in`) and exits faster
  (`s02-menu-out`, `--ease-exit`) before unmounting, exposed as
  `data-state="open" | "closing"` on the queue list. Reduced motion collapses
  both to the end state.
- Layout keeps `min-w-0` truncation so the card stays usable at 320–390px.

## Do / Don't

- Do pass stable track `id`s — they are the queue row keys.
- Do control `position`/`playing` if you attach a real audio element, and seek
  that element from `onPositionChange`/`onTrackIndexChange`.
- Don't expect audible output: this component never creates an `<audio>` node.
- Don't nest another card inside the queue rows; rows are plain buttons.
