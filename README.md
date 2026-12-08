# @kumi/ui

Kumi — a matte, monochrome, motion-first component library. Built on
[Base UI](https://base-ui.com) with the shadcn component model.

- 262 components — Inter + OpenMono, two themes (dark/light) with five accents
- Three-layer token system: primitives → semantics → system
- Two ways to install: npm package or shadcn registry (copy-in source)

## Install

### npm

```bash
npm i @kumi/ui
```

```tsx
import "@kumi/ui/styles.css"
import { Button, ThemeProvider } from "@kumi/ui"

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" defaultAccent="teal">
      <Button>Ship it</Button>
    </ThemeProvider>
  )
}
```

Requires React 19 and Tailwind v4 in your app. The library ships compiled CSS
with all tokens and component styles.

Theming: dark by default; light via `.light` + `data-theme` —
`toggleTheme` flips dark ↔ light. Pass
`defaultAccent` (`"teal" | "azure" | "violet" | "rose" | "amber"`) to
`ThemeProvider`, or switch at runtime with `useTheme().setAccent(...)` —
theme and accent persist in `localStorage`. Type is a single family, Inter
(400–700 + italics), loaded by the shipped CSS; self-host if you prefer.

### shadcn registry

Add the registry to your `components.json`:

```json
{
  "registries": {
    "@Kumi": "https://aethlon.github.io/Kumi-UI/r/{name}.json"
  }
}
```

Then add components one at a time:

```bash
npx shadcn@latest add @kumi/button
```

First-time setup, once per project:

```bash
npx shadcn@latest add @kumi/system02   # tokens + motion utilities
npx shadcn@latest add @kumi/utils      # cn()
npx shadcn@latest add @kumi/icons      # Hugeicons wrappers
```

Registry components land in your project as source you own. See
[docs/REGISTRY.md](./docs/REGISTRY.md) for the full registry workflow.

## Development

```bash
npm install        # npm-managed (see AGENTS.md)
npm run dev        # component viewer (Vite)
npm run build      # typecheck + viewer build
npm run build:lib  # library build → dist/
npm run registry   # registry.json → public/r/*.json
npm run check      # typecheck + lint
```

## Docs

- [DESIGN-GUIDE.md](./DESIGN-GUIDE.md) — design language, tokens, motion,
  component rules, and the sync contract
- [docs/REGISTRY.md](./docs/REGISTRY.md) — registry and publishing workflow
- [docs/COMPONENT-ROADMAP.md](./docs/COMPONENT-ROADMAP.md) — 200-component
  wishlist mapped to shipped status
- [AGENTS.md](./AGENTS.md) — repo rules for AI agents and contributors

## License

MIT © Kumi
