# Media Row

A horizontal snap-scroll rail of `MediaCard`s with arrow buttons and single-item playback.

## When to use

- "Up next" / continue-watching rails where cards should browse sideways rather than wrap.
- Generated video sets inside a narrow column.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MediaItem[]` | — | Media to render (see `media-card`) |
| `playingId` / `defaultPlayingId` | `string \| null` | `null` | Controlled or seed single-play state |
| `onPlayingChange` | `(id, media, playing) => void` | — | Fired on every play/pause |
| `title` | `string` | — | Optional rail heading (also the region label) |
| `emptyTitle` / `emptyDescription` | `string` | `No media yet` | Empty-state copy |
| `size` | `sm \| default` | `default` | Card width in the rail |

## Accessibility

- Arrows are labelled buttons that disable at the ends of the rail; scrolling uses instant steps under `prefers-reduced-motion`.
- The rail is a labelled, focusable region, so keyboard users can scroll it directly; every card keeps its own play button.
- Only one card plays at a time; play state is announced by `aria-pressed` plus the text PLAYING badge.

## Motion

- Arrow scrolling is smooth only when reduced motion is off; hover transitions are eased `--ease-snappy`.

## Do / don't

- Do keep rails short (a handful of items) — long libraries belong in `media-grid`.
- Don't hide the arrows on touch devices; the rail itself scrolls natively there.
