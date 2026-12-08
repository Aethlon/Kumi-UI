# @kumi/icons

Phosphor icon wrappers with a lucide-compatible API, extracted from the
app's former `src/lib/icons.tsx` (now a bridge re-export, so every existing
`@/lib/icons` import keeps working with identical export names).

## Size / weight rules

- **16px default size** — pass `size={16}` or the `size-4` class; the wrappers
  forward `size` unchanged (no hidden scaling).
- **`weight="light"` is the default** — matches the former `strokeWidth={1.2}`
  look. Pass `weight` explicitly only for deliberate emphasis.
- **`color="currentColor"` is the default** — icons inherit the surrounding
  text color; tint via a parent `text-*` token utility, never a hex.
- The legacy `strokeWidth` prop is accepted (and ignored/mapped) for
  Hugeicons-era call sites, and `HugeiconsIcon` is kept as a compat shim for
  the former `{ icon, size, strokeWidth }` rendering API.

## Peer dependency

`@phosphor-icons/react` is a **peer dependency** (also `react`): the consumer
app supplies both, so tree-shaking/version choice stays with the app.

## Exports

`XIcon`, `CheckIcon`, `SearchIcon`, `Loader2Icon`, `CircleCheckIcon`,
`InfoIcon`, `TriangleAlertIcon`, `OctagonXIcon`, `ChevronDownIcon`,
`ChevronUpIcon`, `ChevronLeftIcon`, `ChevronRightIcon`,
`MoreHorizontalIcon`, `MinusIcon`, `PanelLeftCloseIcon`,
`PanelLeftOpenIcon`, the `HugeiconsIcon` shim, and the `SystemIconProps`
type. `makeIcon` (in `src/icon-base.ts`) is package-internal.
