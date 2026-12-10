# Dev Console

Terminal-style developer console with a command input and streamed, toned output lines.

## When to use

- Use it as an in-app devtools drawer, build log, or REPL surface.
- Use `onCommand` to produce output lines from real commands.
- Do not use it for Do not use it as a chat composer or a production terminal..

## Install

```tsx
import { DevConsole } from "@kumi/ui/dev-console"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| lines | DevConsoleLine[] | seed lines | Controlled output lines; when omitted, session lines append after `initialLines` |
| initialLines | DevConsoleLine[] | built-in seed | Starting lines for the uncontrolled mode |
| onCommand | (cmd)=>string|DevConsoleLine[]|void | — | Returns output for a submitted command; `clear` is built in |
| showInput | boolean | true | Hide the command row for read-only logs |
| emptyLabel | string | No output yet. | Shown when there are no lines |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |

Lines carry a tone (`info` cornflower dot, emerald success, amber warn, rose error, muted system) and render in dotmatrix type.

## Accessibility

- Interactive rows and triggers are real buttons/inputs with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Keyboard: Tab reaches controls; trees also support ArrowUp/ArrowDown to move between rows and ArrowRight/ArrowLeft to expand or collapse.
- Motion is limited to short eased color/transform tweens (150ms, `--ease-snappy`) and collapses under `prefers-reduced-motion`.
- Content scrolls inside the panel, so it stays usable at 390px.

## Do / Don't

- Use it as an in-app devtools drawer, build log, or REPL surface.
- Use `onCommand` to produce output lines from real commands.
- Do not use it as a chat composer or a production terminal.
