# Spawn Button

The action that creates a subagent: idle plus icon, a spinning spawning state while the request is in flight, then a spawned check state. Works controlled or self-managed.

## When to use

- Use it as the primary "create subagent" action in run headers and delegate flows.
- Do not use it as a generic submit button — the spawning state implies an async spawn.

## Install

```tsx
import { SpawnButton } from "@kumi/ui/spawn-button"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| state | "idle" \| "spawning" \| "spawned" | internal | Omit to let the button manage its own click flow |
| label / spawningLabel / spawnedLabel | string | "Spawn subagent" / "Spawning…" / "Spawned" | Text per state |
| onSpawn | () => void \| Promise\<void> | — | In internal mode, a returned promise resolves to the spawned state |
| variant / size | cva | default / md | Maps onto the Button primitive (`default` \| `outline` \| `ghost`) |

## Accessibility

- Spawning sets `aria-busy` and disables the button so double-spawns are impossible.
- The spinner uses `motion-safe:animate-spin`; under `prefers-reduced-motion` it is static.
- Focus ring comes from the Button primitive (`focus-visible:ring-3`).

## Motion

- The icon and label replay a 200ms eased entrance on every state change; the spawned check pops in emerald, the spawning spinner is sky and motion-safe.
- Press feedback (`active:scale-[0.98]`) and a 44px touch target on small screens.
- `prefers-reduced-motion` collapses the entrance and spinner to their end states.

## Do / Don't

- Do drive it controlled when the spawn call lives in your store.
- Don't leave internal mode stuck on "Spawning…" — return a promise or control `state`.
