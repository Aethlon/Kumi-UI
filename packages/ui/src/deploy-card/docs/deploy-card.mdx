# Deploy Card

A deployment summary for one service in one environment: status, target, version and region meta, deploy progress, and a two-step rollback action (request → confirm) so a misclick cannot roll traffic back.

## Installation

```bash
npx shadcn@latest add @kumi/deploy-card
```

## Usage

```tsx
import { DeployCard } from "@kumi/ui/deploy-card"

return (
  <DeployCard
    title="api-gateway"
    environment="Production"
    target="eks-eu-west-1"
    version="v2.4.1"
    region="eu-west-1"
    deployedAt="08:42"
    status="live"
    onRollback={() => rollback("api-gateway")}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Deploy"` | Service name heading. |
| `environment` | `string` | — | Environment badge, e.g. `Production`. |
| `target` | `string` | — | Cluster/target subtitle and meta. |
| `version` | `string` | — | Image tag, dotmatrix. |
| `region` | `string` | — | Region, dotmatrix. |
| `status` | `DeployStatus` | — | `pending` / `deploying` / `live` / `failed` / `rolling-back` / `rolled-back`. |
| `progress` | `number` | `0` | 0–100, shown only while deploying. |
| `deployedAt` | `string` | — | Finish time label, dotmatrix. |
| `onRollback` | `() => void` | — | Fires once, after confirmation. |
| `rollbackLabel` | `string` | `"Roll back"` | Rollback button label. |
| `disabled` | `boolean` | `false` | Hides/disables rollback. |
| `children` | `ReactNode` | — | Footer under the meta rows. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Rollback is a two-step group with an explicit confirm and cancel; cancelling returns to the idle card without side effects.
- Progress exposes `progressbar` values; status is printed as a word, never colour alone.
- The rolling-back spinner is `motion-reduce:animate-none` under reduced motion.

## Motion

- Deploy progress tweens with `--ease-smooth`; disabled under reduced motion.
- The rollback confirm surface stages in and out (grid rows + opacity) before unmounting, and status tone changes tween.

## When to use

- Release dashboards and ops pages that need a safe rollback affordance.

## When not to use

- Build pipelines — use `build-status-card`.
