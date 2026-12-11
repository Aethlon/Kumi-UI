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

## Micro-interactions

- The track is a native 390px-safe snap scroller (`overscroll-contain`, internal scroll only); arrow buttons are 44px targets with press polish, and tiles press at `active:scale-[0.98]` (120ms) under their play button.
- Optional `onLongPress` (500ms hold with filling brand bar) fires instead of toggling playback; the play button is the visible equivalent, and Shift+F10 / ContextMenu on the focused play button fires the same callback.
- The example cycles playback every 3s, pausing on hover/focus and stopping permanently on first interaction; no loop under reduced motion.

## Interaction

The example hands playback across the row every 2.6s, pausing on hover/focus; scroll arrows keep 44px targets with press feedback.
