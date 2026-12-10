# Image carousel

A slide deck of images with arrows, dots, keyboard navigation and optional autoplay that pauses on hover or focus.

## When to use

- A short generated sequence needs to be stepped through in place.
- Results should advance calmly on their own, with a clear manual override.

## When not to use

- Selecting among many candidates — use `image-grid`.
- Comparing two states — use `image-compare` or `before-after-slider`.

## Usage

```tsx
import { ImageCarousel } from "@kumi/ui/image-carousel"

<ImageCarousel
  images={[{ src: "https://picsum.photos/seed/kumi-one/960/540", alt: "Slide one", caption: "Opening frame" }]}
  autoplayMs={3200}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `ImageCarouselItem[]` | `[]` | Slides (`src`, `alt`, optional `caption` / `meta`). |
| `index` / `defaultIndex` | `number` | `0` | Controlled / uncontrolled starting slide. |
| `onIndexChange` | `(index, image) => void` | — | Fired on any navigation. |
| `autoplayMs` | `number` | `0` | Advance interval; `0` disables autoplay. Pauses on hover/focus and under reduced motion. |
| `showCaption` | `boolean` | `true` | Caption visibility. |
| `aspect` | `"video" \| "standard" \| "wide"` | `"video"` | Slide media ratio. |

## Accessibility

- Arrow keys move slides, `Home` / `End` jump to the ends; the region is labelled and slides announce `n of m`.
- Inactive slides are inert, so hidden controls cannot be tabbed to.
- Autoplay never runs under `prefers-reduced-motion` and pauses while the carousel is hovered or focused.

## Micro-interactions

- Drag the slides: the track follows the finger 1:1 (no transition while dragging, direction-locked after ~8px), commits past ~35% of the viewport width, and snaps back below threshold. Arrows, dots, and the play/pause button are 44px targets with press polish; the slide counter and caption crossfade on change.
- Holding a slide for 500ms (filling brand bar; movement, release, or Escape cancels) toggles autoplay pause — the visible play/pause button is the equivalent control, and Shift+F10 on the carousel does the same from the keyboard. Autoplay already pauses on hover/focus and never runs under reduced motion.
