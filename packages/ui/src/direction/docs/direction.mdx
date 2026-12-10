# Direction

A direction provider that sets the `dir` attribute on its wrapper and exposes
the current direction through `useDirection`, so directional icons and layout
can react without touching the document.

## When to use

- Use it to wrap a subtree whose direction can switch at runtime.
- Do not use it to set the whole document direction; set `dir` on `<html>` for that.

## Install

```tsx
import { DirectionProvider, useDirection } from "@kumi/ui/direction"
```

## Usage

```tsx
<DirectionProvider defaultDir="ltr">
  <Shell />
</DirectionProvider>

function Shell() {
  const { dir, setDir } = useDirection()
  return <button onClick={() => setDir(dir === "ltr" ? "rtl" : "ltr")}>Flip</button>
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dir` | `"ltr" \| "rtl"` | — | Controlled direction |
| `defaultDir` | `"ltr" \| "rtl"` | `"ltr"` | Initial direction when uncontrolled |
| `onDirChange` | `(dir) => void` | — | Change callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Wrapper variant (no visual change) |

`useDirection()` returns `{ dir, setDir }` and throws outside a provider.
`flipDirection(dir)` returns the opposite direction.

## Accessibility

The wrapper renders a real `dir` attribute, so assistive technology announces
text direction correctly. Directional glyphs should keep their meaning when
unflipped; use `dir`-aware CSS (`ms-*`, `me-*`, `start`/`end`) instead.

## Do / Don't

- Do use logical CSS properties inside the subtree.
- Don't mirror brand marks or clocks; only directional affordances flip.
