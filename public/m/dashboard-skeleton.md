# Dashboard Skeleton

A mobile-compatible loading skeleton for dashboards — sidebar rail, header, KPI stat cards and chart cards built from shimmer blocks. Render it while dashboard data loads, then swap in the real dashboard.

## When to use

- Use it as the loading state for any dashboard or admin home (KPIs + charts), especially while queries resolve.
- Do not use it for single-card loading (use Skeleton directly) or for full-page shells with real navigation (use Dashboard Shell with Skeleton inside it).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/dashboard-skeleton
```

## Usage

```tsx
import { DashboardSkeleton } from "@kumi/ui/dashboard-skeleton"

export function DashboardPage() {
  const { data, isPending } = useDashboardQuery()
  if (isPending) return <DashboardSkeleton />
  return <Dashboard data={data} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `number` | `4` | KPI stat cards in the top row. |
| `charts` | `number` | `2` | Large chart cards in the middle row. |
| `sidebar` | `boolean` | `true` | Sidebar rail with nav rows (desktop only, hidden below `lg`). |
| `navItems` | `number` | `6` | Sidebar navigation rows. |
| `ariaLabel` | `string` | `"Loading dashboard"` | Accessible loading label. |
| `variant` | `"default" \| "quiet"` | `"default"` | Density/spacing scale. |
| `size` | `"sm" \| "md"` | `"md"` | Density scale passed to the root variants. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops card chrome for embedding the skeleton inside another surface.
- `size` adjusts density only; the layout (sidebar → header → stats → charts) is identical.

## Accessibility

- The root is `role="status"` with `aria-busy="true"` and the `ariaLabel` text, so assistive tech announces the loading state once.
- Every shimmer block is decorative (`aria-hidden` via the Skeleton primitive) and stays out of the accessibility tree.
- Shimmer animation is handled by the Skeleton primitive and collapses under `prefers-reduced-motion`.

## Responsive behavior

- Below `lg` the sidebar rail is hidden and a compact menu block appears in the header row.
- Stat cards stack 1-up on phones, then 2-up, then 4-up at `xl`; chart cards stack 1-up until `lg`.
- No horizontal overflow at 320px: bars and blocks are fluid (`flex-1`), text lines truncate by fixed widths.

## Do / Don't

- Do match `stats`/`charts` counts to the real dashboard so the layout doesn't jump when data lands.
- Do keep it mounted only while loading — swap to real content as soon as data (or an error state) is available.
- Don't put interactive elements inside the skeleton; it is inert by design.
