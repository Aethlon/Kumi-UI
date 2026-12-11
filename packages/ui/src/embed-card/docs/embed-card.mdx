# Embed Card

An external-link preview card for generated answers and threads: tonal provider tile, dotmatrix host + path, title, clamped description, provider badge, and copy / open-external actions.

## When to use

- A URL surfaced inside generated content needs an honest, scannable preview before anyone clicks.
- Use `provider` to signal what kind of destination it is (`web`, `docs`, `video`, `code`, `social`).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `link` | `EmbedLink` | — | `{ id, url, title, description?, provider?, host?, faviconUrl? }` |
| `onOpen` | `(link) => void` | — | When given, the open action is a button; otherwise it renders a new-tab anchor to `link.url` |
| `onCopyLink` | `(link) => void` | — | Called after a copy attempt for `link.url` |
| `copyable` | `boolean` | `true` | Render the copy-link button (flips to “Copied” for ~1.6s) |
| `variant` | `default \| quiet` | `default` | Card surface |
| `size` | `sm \| default` | `default` | Text scale; `sm` also shrinks the tile and clamps the description to one line |

The host + path line is derived from `link.url` (leading `www.` stripped); pass `link.host` to override the host while keeping the derived path.

## Accessibility

- The tile and provider glyphs are decorative (`aria-hidden`); host, title and description carry the meaning as text.
- The open action is labelled `Open <title>` (button) or `Open <title> in a new tab` (anchor); the copy action is labelled `Copy link to <title>` and announces “Copied” via `aria-live="polite"`.
- Every control keeps a visible `focus-visible:ring-3 ring-ring/50` ring, and the card itself shows a focus-within ring.
- A missing or unloadable `faviconUrl` falls back to the provider glyph tile, so the card never renders a broken image.

## Motion

- Hover lift and border/shadow shifts are eased tweens (`--ease-snappy`, 200ms) gated behind `motion-safe`, collapsing under `prefers-reduced-motion`.
- Copy success swaps the icon with a short check-pop (the printed `Copied` word always accompanies the brand check). Open/copy actions grow to 44px targets on coarse pointers.
- The example autoplays a deterministic provider-filter cycle every ~2.6s, pauses on hover/focus, hands over permanently on copy/open, and stays static under reduced motion.

## Do / don't

- Do pass `provider` and a one-line `description` so the dotmatrix host line and clamped summary stay informative at 390px.
- Don't use for internal navigation — use a link or button; don't embed rich media here — use `video-card` or `embed-block` for iframes.
