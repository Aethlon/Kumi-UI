# Media Grid

A responsive grid of `MediaCard`s where starting one item pauses any other.

## When to use

- A library, channel or uploads surface of playable cards.
- Generated video results shown several at a time.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MediaItem[]` | — | Media to render (see `media-card`) |
| `playingId` / `defaultPlayingId` | `string \| null` | `null` | Controlled or seed single-play state |
| `onPlayingChange` | `(id, media, playing) => void` | — | Fired on every play/pause |
| `title` | `string` | — | Optional header with count/playing badge |
| `emptyTitle` / `emptyDescription` | `string` | `No media yet` | Empty-state copy |
| `size` | `sm \| default \| lg` | `default` | Column density; single column below ~480px |

## Accessibility

- Single-play is enforced in state, so only one card ever announces `aria-pressed=true` at a time.
- The header badge announces `1 playing` via a polite live region.
- Cards keep their labelled play/pause buttons and focus rings at every breakpoint.

## Motion

- Card entrance/hover is eased `--ease-snappy`, collapsed under `prefers-reduced-motion`.

## Do / don't

- Do control `playingId` when playback must sync with an external player.
- Don't use a grid for a long rail — use `media-row` for horizontal browsing.

## Micro-interactions

- Tiles press with `active:scale-[0.98]` (120ms) while their play button is pressed, and the header badge pops between "N videos" and "1 playing" as playback changes.
- Optional `onLongPress` (500ms hold with a filling brand bar) fires instead of toggling playback; each card's play button is the visible equivalent control, and Shift+F10 / ContextMenu on the focused play button fires the same callback.
- The example cycles playback every 3s, pausing on hover/focus and stopping permanently on first play/pause interaction; no loop under reduced motion.

## Interaction

Tiles stagger in on mount (≤300ms). The example hands playback across tiles every 2.6s, pausing on hover/focus and handing over permanently on the first interaction.
