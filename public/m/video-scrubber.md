# Video Scrubber

A thumbnail strip over a timeline `Slider`: frames are seek buttons, the active frame is ringed, and the elapsed/total times plus a live frame readout sit above/below. The strip scrolls horizontally inside the card on narrow screens.

## When to use

- Use it for video previews where scene thumbnails help navigation.
- Do not use it for audio-only media - use `MediaPlayerBar` or `Waveform`.

## Usage

```tsx
import { VideoScrubber } from "@kumi/ui/video-scrubber"

<VideoScrubber
  duration={160}
  frames={[{ label: "Cold open", time: 0, src: "/poster.jpg" }]}
  defaultPosition={18}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Scrub"` | Heading |
| `frames` | `VideoScrubberFrame[]` | 8 generated frames | `{ src?, alt?, label?, time? }`; no `src` renders a matte placeholder tile |
| `duration` | number | `60` | Total seconds |
| `position` / `defaultPosition` | number | `0` | Playhead seconds |
| `onPositionChange` | `(position) => void` | - | Fired on slider/frame seek |
| `onFrameHover` | `(frame, index) => void` | - | Frame hover/focus callback |
| `disabled` | boolean | `false` | Disables frames and slider |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding |

## Variants

- `variant`: `default` or `quiet`. `size`: padding. Times use `font-dotmatrix`.

## Accessibility

- Frames are buttons labelled by scene + time (44px targets, eased hover/focus lift and press scale); the seek slider is labelled `Seek video` and follows the Base UI slider keyboard contract.
- The readout is `aria-live` and re-pops per frame; the active frame is ringed in `--brand` and always named in words. Hover lift collapses under `prefers-reduced-motion`, where frames render at their final state.
- Frames fade in once on mount (staggered ≤300ms total). The strip scrolls inside its container at 390px.
- The living example steps the playhead through frames every 2.6s, pauses on hover/focus, and hands over permanently on the first seek.

## Do / Don't

- Do supply real poster `src`s for production use.
- Don't put the slider overlay over text - the timeline pill is deliberately opaque matte.
