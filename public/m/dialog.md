import { Button } from "@kumi/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kumi/ui/dialog"

# Dialog

Dialog is a focused overlay used for short, interruptive tasks: confirming a destructive action, collecting a few fields, or previewing details without leaving the current page. It is built on the Base UI dialog primitive, so focus trapping, Escape to close, and scroll locking come handled out of the box.

Use Dialog when the decision or input is small and the user must resolve it before continuing. For longer workflows or content the user may want to return to later, prefer a dedicated page or a drawer instead of stacking dialogs.

## Installation

```bash
npx shadcn@latest add @kumi/dialog
```

## Usage

```tsx
import { Button } from "@kumi/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@kumi/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Open dialog
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Deploy relay</DialogTitle>
      <DialogDescription>
        Register a new relay channel on the grid.
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
```

<div className="mt-6">
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Deploy relay</DialogTitle>
        <DialogDescription>Register a new relay channel on the grid.</DialogDescription>
      </DialogHeader>
      <p className="text-sm font-normal text-muted-foreground">The relay starts idle. You can start a run as soon as it registers.</p>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button>Deploy</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</div>

## API

- `Dialog` — the root. Accepts `open`, `defaultOpen`, and `onOpenChange` to control visibility, plus the usual Base UI root props.
- `DialogTrigger` — opens the dialog. Use the `render` prop with a Button to style the trigger, or render it as a plain button.
- `DialogContent` — the popup panel. `showCloseButton` toggles the built-in close icon, and `className` controls width and padding. Content sits on the card surface with the modal shadow.
- `DialogTitle` and `DialogDescription` — the heading and supporting line. Always provide a title; assistive tech announces it when the dialog opens.
- `DialogHeader` and `DialogFooter` — layout wrappers for the title block and the action row. `DialogFooter` also accepts `showCloseButton` to render a Close action.
- `DialogClose` — closes the dialog. Use the `render` prop with a Button for ghost or outline close actions in the footer.

## Behavior & motion

- Modal by default: Base UI traps focus, restores it to the trigger on close, locks page scroll and blocks the page behind the popup.
- `Escape` and a press on the backdrop dismiss the dialog; `Tab` / `Shift+Tab` cycle inside it.
- Enter is staged: the backdrop fades with `s02-overlay-in` while the panel rises 8px with `s02-dialog-in`; exit is faster via `s02-overlay-out` / `s02-dialog-out`, all driven by `data-open` / `data-closed`. `prefers-reduced-motion` collapses both to the end state.
- At 390px the panel is capped at `calc(100vw - 1.5rem)` and the viewport height, scrolling internally. Close and footer targets grow to 44px on touch widths.

Pass `modal={false}` for a non-modal dialog; it then renders without `aria-modal` and does not trap focus.
