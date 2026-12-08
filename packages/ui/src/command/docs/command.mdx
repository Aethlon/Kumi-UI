import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@kumi/ui/command"

# Command

Command is a filterable command palette built on `cmdk`. A search input filters a grouped, keyboard-navigable list of actions as the user types; the same surface works inline in a panel or modal as a `CommandDialog` opened with ⌘K. Filtering, highlighting, and arrow-key movement are handled by `cmdk`.

Use Command when there are many actions or destinations and the user should not have to hunt through menus — jump-to navigation, quick actions, and search-across-everything surfaces. The inline form suits a fixed panel; `CommandDialog` suits the global palette.

## Installation

```bash
npx shadcn@latest add @kumi/command
```

## Usage

```tsx
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@kumi/ui/command"

<Command>
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>Deploy relay</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

<div className="mt-6 max-w-md">
  <Command>
    <CommandInput placeholder="Type a command or search…" />
    <CommandList>
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Actions">
        <CommandItem>Deploy relay</CommandItem>
        <CommandItem>Pause telemetry</CommandItem>
        <CommandItem>Purge logs</CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Danger">
        <CommandItem>Delete relay</CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</div>

For the modal form, wrap the same tree in `CommandDialog` and wire `open` / `onOpenChange` to a ⌘K listener — the dialog form handles focus and dismissal. It is documented under API below. Item text is what gets filtered, so write labels the way users will type them. Act on `onSelect` rather than `onClick` so keyboard and pointer selection share one handler.

## API

- `Command` — the root (cmdk). Forwards cmdk props such as `label` (the accessible name of the list) and `filter` for custom matching; `className` styles the popover surface, radius, and shadow.
- `CommandDialog` — modal wrapper on Dialog. Accepts `open` / `onOpenChange`, plus `title` and `description` (rendered as a visually hidden dialog heading for assistive tech) and `showCloseButton`, which defaults to `false`.
- `CommandInput` — the filter input with a built-in search icon. Forwards native input props; `placeholder` is the prompt text.
- `CommandList` — the scrollable results region, capped at `max-h-72` with hidden scrollbars.
- `CommandEmpty` — shown when the filter matches nothing. Always render it so an empty search explains itself.
- `CommandGroup` — a labelled section. The `heading` renders in micro type above its items.
- `CommandItem` — one action. Act on `onSelect`; `value` overrides the filtered text (useful for synonyms/keywords) and `disabled` removes it from matching and selection. A trailing check shows when `data-checked` is set.
- `CommandShortcut` — a right-aligned keyboard hint in the data face, such as `⌘K`.
- `CommandSeparator` — a hairline divider between groups.

## Accessibility notes

- `cmdk` implements the combobox/listbox pattern: the input owns `aria-activedescendant`, items take `role="option"`, and the list takes `role="listbox"`. Pass a meaningful `label` to `Command` so the list is named.
- Arrow keys move the active item, `Enter` runs `onSelect`, and typing filters live. The active item is lit via `data-active` / `data-selected` and also by colour shift alone — keep the label text informative.
- `CommandDialog` requires its hidden `DialogTitle`/`DialogDescription` (the `title`/`description` props) so the modal is announced correctly; `Escape` closes via the Dialog primitive.
- Do not put destructive actions as the only match for a vague query — keeping `Danger` items in their own group and at the end avoids accidental selection.

## Motion notes

- The inline surface is static; only the active item highlight moves, on `ease-snappy` background and colour tweens — no sliding indicator.
- `CommandDialog` enters and exits with the Dialog overlay utilities (`s02-pop-in` / `s02-pop-out` fade plus 8px shift, no scale pop) over `bg-overlay`, with the modal shadow.
- Focus stays in the input while filtering; opening a `CommandDialog` autofocuses the input per the cmdk/Dialog behaviour.
- All motion collapses under the global `prefers-reduced-motion` block and `MotionConfig reducedMotion="user"`.

## When to use / When not to use

**Use Command when** the set is large, searchable, or action-shaped: a ⌘K palette, jump-to navigation, or quickly running one of many commands from one place.

**Do not use Command when** the choice is a single form value from a short fixed list — use Select — or when the options must always be visible for comparison — use Tabs or a plain list of buttons. Never hide a critical, must-not-miss action only inside a palette.
