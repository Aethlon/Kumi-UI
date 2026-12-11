# Language Switcher

Language dropdown showing dotmatrix locale codes with a check on the active language.

## Install

```tsx
import { LanguageSwitcher } from "@kumi/ui/language-switcher"
```

## Usage

```tsx
<LanguageSwitcher languages={langs} value={locale} onValueChange={setLocale} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `languages` | `LanguageOption[]` | built-in set | Options (`id`, `code`, `label`) |
| `value` | `string` | — | Controlled active language id |
| `defaultValue` | `string` | first option | Uncontrolled initial id |
| `onValueChange` | `(id, language) => void` | — | Fired with the chosen language |
| `label` | `string` | `"Switch language"` | Trigger accessible name |
| `disabled` | `boolean` | `false` | Disables the trigger |
| `variant` / `size` | `default\|quiet` / `sm\|default` | `default` | Trigger styling |

## Accessibility

Base UI menu radio group: arrow keys, Enter/Space to select, Escape to
close, check indicator + `aria-checked` on the active row, visible
focus ring, menu capped to the viewport width.

## Motion

- The menu surface uses the staged menu tier (`s02-menu-in` / faster `s02-menu-out` on `data-open` / `data-closed`) with `data-highlighted` row highlights and a popping radio check.
- The trigger caret rotates 180° over 200ms `--ease-snappy` while open; rows reach 44px tall below `sm`.
- The active language is carried by the check, `aria-checked`, the printed name and its dotmatrix code — never colour alone.
- Under `prefers-reduced-motion` the menu tween and caret rotation collapse to their end states.

## Do / Don't

- Do keep `code` short (EN, ES…) — it renders in dotmatrix telemetry type.
- Don't translate the language names themselves unless your locale set requires it.
