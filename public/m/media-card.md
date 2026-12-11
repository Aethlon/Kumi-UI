# Media Card

A playable media tile: 16:9 thumbnail with a flat fallback, duration badge, centred play/pause overlay, title and creator row.

## When to use

- One video or media item in a grid, row or feed where playback is the primary action.
- Generated video results that need a clear play affordance.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `media` | `MediaItem` | — | `{ id, title, src?, duration?, durationSeconds?, meta?, creator?, creatorInitials? }` |
| `playing` | `boolean` | — | Controlled play state; omit for a self-toggling card |
| `onPlayToggle` | `(media, playing) => void` | — | Fired with the next state |
| `variant` | `default \| quiet` | `default` | Card surface |
| `size` | `sm \| default` | `default` | Text/thumbnail glyph scale |

## Accessibility

- The overlay is a real button with `aria-pressed` and a `Play`/`Pause <title>` label that updates with state.
- Playing also shows a text `PLAYING` badge — state is never colour alone.
- Duration, creator initials and meta are real text in dotmatrix; the thumbnail itself is decorative.
- A missing/unloadable `src` renders a muted thumb with the video glyph, so layout never breaks offline.

## Motion

- Hover lift and play-button scale are eased `--ease-snappy` tweens, collapsed under `prefers-reduced-motion`.

## Do / don't

- Do control `playing` (via `media-grid`/`media-row`) when only one item may play at a time.
- Don't fake playback progress here — use `video-card` for watched percentage.

## Interaction

The example hands playback between the two cards every 2.6s. The play/pause glyph swaps with a pop, the brand Playing badge (always paired with its printed word) pops in, and the 44px play button presses with `active:scale-95`.
