# Repo map

Proportional codebase treemap showing active agent hotspots. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/repo-map
```

## Usage

```tsx
import { RepoMap } from "@/components/ui/repo-map"

export default function RepoMapDemo() {
  return (
    <RepoMap
      files={[
        { path: "packages/ui/src/agent-inbox/agent-inbox.tsx", lines: 240, agent: "Atlas", edited: true },
        { path: "packages/tokens/src/themes/dark.css", lines: 75, agent: "Docs", edited: true },
        { path: "packages/ui/src/search-input/search-input.tsx", lines: 110 },
        { path: "packages/ui/src/data-table/data-table.tsx", lines: 260 },
        { path: "apps/docs/src/Viewer.tsx", lines: 320 },
        { path: "packages/ui/src/button/button.tsx", lines: 60 },
      ]}
    />
  )
}
```

## API

- `selectedPath` / `onSelectPath` — controlled selection. Omit both for internal selection; the detail row announces the active file.
- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` reaches each file tile (at least 44px tall); `Enter`/`Space` selects it. The selected file is exposed with `aria-pressed` and a polite live detail row.

## Motion

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`tool-calls-network`](#/docs/tool-calls-network) — Tool calls network
- [`api-playground`](#/docs/api-playground) — API playground
