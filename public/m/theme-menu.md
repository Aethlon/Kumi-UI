# Theme Menu

A Light/Dark radio dropdown wired to the `ThemeProvider` context (`useTheme` from `../theme`), falling back to controlled or internal state when no provider is present.

## When to use

- Use it in app headers and settings surfaces for an explicit theme choice.
- Do not use it for a system/auto option — only `light` and `dark` exist.

## Install

```tsx
import { ThemeMenu } from "@kumi/ui/theme-menu"
import { ThemeProvider } from "@kumi/ui/theme"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | ThemeMenuMode | — | Controlled theme; wins over the context |
| defaultValue | ThemeMenuMode | dark | Uncontrolled initial theme without a provider |
| onValueChange | (theme) => void | — | Fires with the chosen theme |
| ariaLabel | string | Open theme menu | Accessible name of the trigger |

Precedence: controlled `value`, then `ThemeProvider` context, then internal state. With a provider, choosing an item calls `setTheme` and persists via the provider.

## Accessibility

- Radio items expose `menuitemradio` with checked state; the trigger shows the active theme label.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes. Items use `data-highlighted` styling.

## Do / Don't

- Do mount it inside `ThemeProvider` for app-wide switching.
- Don't add a third "system" item — resolve system preference at the provider level instead.
