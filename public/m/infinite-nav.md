# Infinite Nav

Sentinel-driven loading for append feeds, with a manual fallback button that always works.

## When to use

- Use it under feeds that grow as the user scrolls (event logs, message lists, search results).
- Use Load More when loading should only ever be explicit, and Pager for known page totals.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| onLoadMore | () => void \| Promise\<unknown> | - | Fired when the sentinel nears the viewport, or the button is clicked |
| hasMore | boolean | true | When false, rendering stops and the end label shows |
| loading | boolean | false | Disables triggers and shows the loading state |
| rootMargin | string | "200px" | IntersectionObserver preload distance |
| label / loadingLabel / endLabel | ReactNode | "Load more" / "Loading" / "End of results" | Button and status copy |
| showButton | boolean | true | Hide the fallback button (sentinel-only) |

## Variants

- `quiet` renders the fallback as a ghost button for inline feeds.

## Accessibility

- The fallback button is a real, keyboard-reachable Button; loading is announced via a polite live region.
- The spinner uses `motion-safe:animate-spin`, so reduced-motion users see a static glyph.

## Motion

- The fallback button is a shared `Button`, so it carries the standard press tween, focus ring and 44px coarse-pointer height.
- The loading status and the end-of-results label enter with `s02-pop-in` instead of swapping instantly; the spinner is `motion-safe:animate-spin`.
- Under `prefers-reduced-motion` the pops collapse to the end state and the spinner renders static.

## Do / Don't

- Do guard your own loader against double-fires; the component already ignores triggers while `loading` or `!hasMore`.
- Don't rely on the sentinel alone in tests or SSR: the button fallback is the guaranteed path (and the observer is guarded when `IntersectionObserver` is undefined).
