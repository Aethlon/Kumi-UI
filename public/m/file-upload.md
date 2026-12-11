# File upload

Drag-and-drop dropzone with a removable file list. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/file-upload
```

## Usage

```tsx
import { FileUpload } from "@kumi/ui/file-upload"

export default function FileUploadDemo() {
  return (
    <FileUpload
      label="Drop reference files here"
      description="PNG, PDF or text — up to 25 MB each"
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Always associate a Label (or Field) with the control; errors use aria-invalid with a destructive ring, not color alone.
- Focus rings stay visible; placeholder text is never the only label.
- Keyboard: `Tab` — Move between fields; `↑ ↓` — Step values in numeric and list controls.

## Motion & touch

The dropzone carries `data-dragging` while a drag is over it (brand-tinted border, icon lifts, eased `--ease-snappy` press), the queued-file count is a polite live region that pops on change, and the file list reveals through a staged `grid-rows 0fr -> 1fr` container with an `s02-list-in` stagger. Remove buttons are 44px targets with hover/focus equivalents. An optional controlled `files` prop (paired with the existing `onFilesChange`) lets consumers own the queue; omitting it keeps the built-in uncontrolled list. Motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle adding files, pauses on hover/focus, and hands over permanently on first interaction.

## Motion

- Focus and hover transitions run at duration-micro with ease-snappy; invalid state swaps the ring, not the layout.
- No layout shift on state change — color and shadow only.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`date-range-picker`](#/docs/date-range-picker) — Date range picker
- [`color-picker`](#/docs/color-picker) — Color picker
