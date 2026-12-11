# Integration settings

Settings for a connected service: enabled switch, masked API key, validated site address, time zone and a sticky save bar. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/integration-settings
```

## Usage

```tsx
import { IntegrationSettings, type IntegrationSettingsIntegration } from "@kumi/ui/integration-settings"

export default function IntegrationSettingsDemo() {
  const [integration, setIntegration] = React.useState(INITIAL)

  return (
    <IntegrationSettings
      integration={integration}
      validated
      timezones={[
        "UTC",
        "Europe/London",
        "Europe/Berlin",
        "America/New_York",
        "America/Los_Angeles",
        "Asia/Tokyo",
      ]}
      onSave={(values) => setIntegration((prev) => ({ ...prev, ...values }))}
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
- The enabled row tints on hover/focus-within (150ms snappy); the connection dot tweens colour with its printed "Connected"/"Disabled" word. The API-key eye toggle is a 44px touch target (`size-11`, smaller above `sm`) with a `0.98` press, and Save presses the same way.
- The sticky save status is a polite live region whose state word ("Unsaved changes" / "Saved") restages with `s02-pop-in`; reduced motion renders the end state instantly.
- The example cycles timezone/enabled stages every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`activity-heatmap`](#/docs/activity-heatmap) — Activity Heatmap
- [`alert`](#/docs/alert) — Alert
