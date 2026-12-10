# Repo Panel

A repository summary for a run's workspace: owner/name, visibility badge, description, telemetry (current branch, file/commit counts, language), and a selectable branch list with per-branch commit counts.

## When to use

- Use it in run sidebars and workspace headers where the active repo and branch matter.
- Do not use it to browse files (use `FileTreeNav`) or review diffs (use `FileReview`).

## Install

```tsx
import { RepoPanel } from "@kumi/ui/repo-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Repository name (dotmatrix) |
| owner / description | string | — | Owner prefix and subtitle |
| defaultBranch | string | "main" | Badged as default in the branch list |
| branches | RepoPanelBranch[] | [] | `name`, optional `commits`/`active`; first 4 render, rest collapse to `+N` |
| filesCount / commits / language | number / number / string | — | Telemetry cells when provided |
| visibility | "public" \| "private" | private | Badge (public gets the emerald signal) |
| updatedAt | string | — | Rendered as `UPDATED …` in dotmatrix |
| branch / onBranchChange | string / (branch) => void | — | Controlled branch selection |
| onOpen | () => void | — | Renders the Open header action |

## Accessibility

- Branch rows are buttons with `aria-pressed` and visible focus rings; the current branch also appears in telemetry.
- Visibility is text, not colour alone; the selected branch glyph takes the brand hue beside its printed name.

## Motion

- Branch rows cascade in once (`s02-list-in`, ≤ 290ms), tween their surface on selection and press with a subtle scale-down.
- The telemetry branch readout re-enters with a short eased rise when the branch changes.
- The bundled example autoplays a calm 2.6s branch rotation, pauses on hover/focus, hands over once you interact, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do bind `branch` to the run workspace so the panel never lies about where code landed.
- Don't list more than a handful of branches inline — the `+N` collapse is intentional.
