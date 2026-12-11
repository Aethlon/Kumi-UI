# Embed Block

A full-width, section-scale embed frame: an aspect-ratio surface with a
centred play/pause affordance and a provider badge, plus a caption row
below carrying the title, the dotmatrix host, and an Open action. Unlike
a link card, the frame itself is the stage — it takes the full width of
its section and the caption sits underneath it.

## Installation

```bash
npx shadcn@latest add @kumi/embed-block
```

## Usage

```tsx
import { EmbedBlock } from "@kumi/ui/embed-block"

export function WalkthroughEmbed() {
  return (
    <EmbedBlock
      aspect="16/9"
      title="Agent run walkthrough"
      host="youtube.com"
      meta="12:04"
      provider="YouTube"
      href="https://youtube.com/watch?v=example"
      onPlayingChange={(playing) => console.log(playing)}
    />
  )
}
```

Pass `playing` to control state yourself, or omit it for uncontrolled
playback. `children` layers custom poster/embed content inside the
frame, under the play affordance. The component never fetches media on
its own — mounting a real provider iframe is the consumer's job, via
`children` or page markup.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Embedded media"` | Caption title below the frame |
| `host` | string | `"example.com"` | Dotmatrix host under the title, e.g. `youtube.com` |
| `meta` | string | — | Extra dotmatrix meta after the host, e.g. `12:04` |
| `provider` | string | `"Video"` | Provider badge in the frame corner, e.g. `YouTube` |
| `posterLabel` | string | derived | Dotmatrix label under the affordance; derived from `aspect` when omitted |
| `aspect` | `"16/9" \| "4/3" \| "21/9"` | `"16/9"` | Frame aspect ratio (frame only, caption unaffected) |
| `playing` / `defaultPlaying` | boolean | `false` | Controlled / initial playing state |
| `onPlayingChange` | `(playing: boolean) => void` | — | Fires when the play/pause affordance toggles |
| `href` | string | — | Destination for the caption Open link (new tab); wins over `onOpen` |
| `onOpen` | `() => void` | — | Fires from the Open button when no `href` link is rendered |
| `disabled` | boolean | `false` | Disables the play affordance and the Open action |
| `variant` | `"default" \| "quiet"` | `"default"` | Matte frame surface, or borderless embedded frame |
| `className` | string | — | Merged after the component classes |
| `children` | ReactNode | — | Poster/embed content layered inside the frame |

## Variants

- **default** — hairline `border-border/35` frame on the matte muted
  well (`rounded-2xl`) for standalone placements.
- **quiet** — transparent, borderless frame for embedding inside an
  already-framed stage.

Aspects size the frame only: `16/9` (`aspect-video`), `4/3`, and `21/9`.
The root and caption stay full-width at every aspect; at 390px the
caption stacks (title/host above, Open below) and the frame spans the
full width.

## Accessibility

- The centre control is a real button labelled **Play embed** /
  **Pause embed** with `aria-pressed`; it is keyboard operable and keeps
  a visible `focus-visible:ring-3` ring.
- The caption Open action is labelled `Open <title>`; with `href` it is
  a real link opening in a new tab (`target="_blank"`,
  `rel="noreferrer"`), otherwise a button firing `onOpen`.
- Host and meta render in `font-dotmatrix` with tabular numbers. The
  decorative provider dot only breathes while playing and is disabled
  under `prefers-reduced-motion`.
- `disabled` disables both the play affordance and the Open action.

## Motion

- Badge dot, frame border, and button state changes use eased tweens
  only (`--ease-snappy`, 200ms) — no spring physics, with
  `motion-reduce:transition-none` on the frame and dot.
- The poster/`Playing` label cross-reveals over 200ms when playback
  toggles (the emerald dot is always paired with the printed `Playing`
  word or the aspect label). The Open action grows to a 44px target on
  coarse pointers.
- The example autoplays play/pause every ~2.6s, pauses on hover/focus,
  hands over permanently on interaction (including Customize changes),
  and stays static under reduced motion. Aspect controls live in the
  Customize dock below the stage.

## When to use

- Embedding a video or rich-media provider at section scale in an
  article, docs page, or generated answer, with a caption crediting the
  host.
- Showing several embeds at different aspect ratios (16:9, 4:3, 21:9)
  in one section flow.

## When not to use

- A compact link preview row or thumbnail card — use a card-scale
  component for that; this block is a full-width section frame.
- Real playback with transport controls, captions, or seek — mount the
  provider player in `children` or use a dedicated player; this block
  toggles embed state only.

## Related

- [`button`](#/docs/button) — the play and Open controls
- [`badge`](#/docs/badge) — the provider badge on the frame
- [`video-preview`](#/docs/video-preview) — a compact simulated playback panel
