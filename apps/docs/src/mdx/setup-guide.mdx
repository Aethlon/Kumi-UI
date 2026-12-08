# Setup guide

Onboarding checklist grouped by stage, with progress and per-task actions. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/setup-guide
```

## Usage

```tsx
import { SetupGuide, type SetupGuideGroup } from "@kumi/ui/setup-guide"

export default function SetupGuideDemo() {
  const [groups, setGroups] = React.useState(INITIAL_GROUPS)

  return (
    <SetupGuide
      title="Get Acme set up"
      description="Finish these steps so your team can ship the first project together."
      groups={groups}
      onToggle={(task, nextDone, _group, groupIndex, taskIndex) => {
        void task
        setGroups((prev) =>
          prev.map((group, gi) =>
            gi !== groupIndex
              ? group
              : {
                  ...group,
                  tasks: group.tasks.map((item, ti) =>
                    ti === taskIndex ? { ...item, done: nextDone } : item,
                  ),
                },
          ),
        )
      }}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.
- Status is always paired with text — a dot or bar alone is not accessible.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move to interactive cells and controls.

## Motion

- Row hovers and value changes transition colors at duration-micro; numbers never animate layout.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`filter-menu`](#/docs/filter-menu) — Filter menu
- [`trend-chart`](#/docs/trend-chart) — Trend chart
