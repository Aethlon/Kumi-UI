# Prompt history

Searchable past prompts in a popover command list, dropped into any composer slot.

## Installation

```bash
npx shadcn@latest add @kumi/prompt-history
```

## Usage

```tsx
import { PromptHistory } from "@kumi/ui/prompt-history"

export default function PromptHistoryDemo() {
  const [text, setText] = useState("")

  return (
    <PromptComposer
      value={text}
      onValueChange={setText}
      leftActions={
        <PromptHistory
          items={[
            { id: "1", text: "Summarize the relay logs", time: "09:12" },
            { id: "2", text: "Draft the handoff note", time: "YDAY" },
          ]}
          onSelect={setText}
        />
      }
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ id, text, time? }[]` | - | Past prompts, newest first |
| `onSelect` | `(text: string) => void` | - | Fired when an entry is picked; the popover closes |
| `emptyText` | `string` | `"No prompt history yet."` | Empty-state copy |
| `className` | `string` | - | Merged onto the inline wrapper |

## Accessibility

- The clock trigger is a labelled icon button with `aria-haspopup` / `aria-expanded` from the popover primitive.
- The search field filters the list as you type; `Escape` closes the popover and returns focus to the trigger.
- Rows are 44px tall on touch and keep the same highlight for hover and keyboard selection.
- Long histories scroll inside the popover (`overscroll-contain`), never the page.

## Motion

- The popover panel stages its enter/exit with `s02-menu-in` / `s02-menu-out` on `data-open` / `data-closed`; the list staggers in with `s02-list-in`.
- Row highlight tweens 150ms with the snappy ease.
- `prefers-reduced-motion` collapses the staging to the instant end state.

## When to use

- Reusing an earlier prompt from the composer without retyping it.

## When not to use

- Browsing long saved-prompt libraries with variables - use `prompt-library` instead.

## Related

- [`prompt-composer`](#/docs/prompt-composer) - the composer this slots into
- [`command`](#/docs/command) - the searchable list primitive
