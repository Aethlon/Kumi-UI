# Macro Composer

Runnable snippet macros: each row appends its steps to a controlled draft and tracks how many times it ran. New macros can be defined inline from a name and comma-separated steps.

## Installation

```bash
npx shadcn@latest add @kumi/macro-composer
```

## Usage

```tsx
import { MacroComposer } from "@kumi/ui/macro-composer"

export function MacroComposerExample() {
  const [text, setText] = React.useState("Team update\n")
  return (
    <MacroComposer
      label="Run a macro"
      value={text}
      onValueChange={setText}
      onMacroRun={(macro) => console.log("ran", macro.id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Macros"` | Visible label for the draft |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | `""` | Controlled draft text |
| `macros` | `MacroComposerMacro[]` | 3 starter macros | Initial macro rows (`{ id, label, description?, steps }`) |
| `onMacroRun` | `(macro) => void` | — | Fires after a macro appends its steps |
| `placeholder` | `string` | `Draft text, macro steps appear here…` | Draft placeholder |
| `disabled` | `boolean` | `false` | Disables every control |
| `variant` / `size` | `default \| quiet` / `sm \| md` | `default` / `md` | Surface and density |

The root also accepts native `div` attributes.

## Accessibility

- Every Run control is named for its macro (`Run macro Standup update`); the draft is a labelled field.
- Run counts are printed words (`ran 2×`) inside a polite live region, so the count never depends on animation alone.
- The inline form error is a `role="alert"` with `aria-describedby` wired from the steps field.

## Motion

- Macro rows stagger in (`s02-pop-in`, 30ms per row) and each run count re-pops on change.
- The form error is an inline reveal (`grid-template-rows: 0fr → 1fr` + opacity) rather than a snap.
- Run/Add controls keep 44px touch targets on phones; all transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep macro ids stable; they key the run counts.
- Don't put destructive actions in a macro without your own confirmation step.
