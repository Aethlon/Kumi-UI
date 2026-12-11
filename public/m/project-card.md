# Project card

Project summary with a progress ring, team avatars and a status picker; details expand from a 44px "Show details" toggle (keyboard and touch friendly, never hover-only). Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/project-card
```

## Usage

```tsx
import { ProjectCard, type ProjectCardStatus } from "@kumi/ui/project-card"

export default function ProjectCardDemo() {
  const [status, setStatus] = React.useState<ProjectCardStatus>("on-track")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ProjectCard
        title="Apollo launch"
        subtitle="Workspace redesign · Q3 release"
        dueLabel="DUE FRI 12 SEP"
        subtasks={[
          { label: "Discovery interviews", done: true },
          { label: "Design tokens", done: true },
          { label: "Onboarding flow", done: true },
          { label: "Settings shell", done: true },
          { label: "Beta invites", done: false },
          { label: "Launch checklist", done: false },
        ]}
        people={[
          { initials: "AM", name: "Ada Merritt" },
          { initials: "JK", name: "Jonas Keller" },
          { initials: "SV", name: "Sara Vidal" },
          { initials: "TP", name: "Tomás Prieto" },
          { initials: "RN", name: "Ruth Nguyen" },
        ]}
        status={status}
    // …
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
- The "Show details" toggle carries `aria-expanded` / `aria-controls`; the detail region animates `grid-template-rows` and is `inert` while collapsed, and the current status is always printed next to its indicator dot.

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

- [`setup-guide`](#/docs/setup-guide) — Setup guide
- [`filter-menu`](#/docs/filter-menu) — Filter menu
