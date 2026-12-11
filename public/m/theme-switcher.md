# Theme Switcher

Light/Dark theme dropdown wired to the theme context, with a controlled fallback.

## Install

```tsx
import { ThemeSwitcher } from "@kumi/ui/theme-switcher"
```

## Usage

```tsx
<ThemeProvider>
  <ThemeSwitcher />
</ThemeProvider>
```

Only `"light"` and `"dark"` themes exist in Kumi — there is no
system/auto option, mirroring `Theme` in `packages/ui/src/theme.tsx`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `"light" \| "dark"` | — | Controlled theme (wins over context) |
| `defaultValue` | `ThemeMode` | `"dark"` | Fallback initial theme without a provider |
| `onValueChange` | `(theme) => void` | — | Fired with the chosen theme |
| `label` | `string` | `"Switch theme"` | Trigger accessible name |
| `disabled` | `boolean` | `false` | Disables the trigger |
| `variant` / `size` | `default\|quiet` / `sm\|default` | `default` | Trigger styling |

State precedence: controlled `value` → `ThemeProvider` context →
internal state. Without a provider the switcher still works as a
controlled/uncontrolled control.

## Accessibility

Base UI menu radio group with check indicator, arrow-key traversal,
Escape to close, visible focus ring, menu capped to the viewport.

## Do / Don't

- Do mount it inside `ThemeProvider` for app-wide switching.
- Don't add a "System" option — Kumi themes are explicit light/dark only.


## Motion and touch

The trigger icon crossfades between sun and moon with an eased tween and the label reveals on change; the menu itself stages via the dropdown-menu overlay contract.
