# Chart artifact

Generated bar or line chart in an artifact container. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/chart-artifact
```

## Usage

```tsx
import { ChartArtifact } from "@kumi/ui/chart-artifact"

export default function ChartArtifactDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <ChartArtifact
        title="Weekly active relays"
        version="V2"
        kind="bar"
        data={[
          { label: "MON", value: 118 },
          { label: "TUE", value: 134 },
          { label: "WED", value: 129 },
          { label: "THU", value: 147 },
          { label: "FRI", value: 162 },
          { label: "SAT", value: 158 },
          { label: "SUN", value: 171 },
        ]}
      />
      <ChartArtifact
        title="Latency p95 by hour"
        kind="line"
        data={[
          { label: "00", value: 182 },
          { label: "04", value: 164 },
          { label: "08", value: 171 },
          { label: "12", value: 205 },
          { label: "16", value: 198 },
          { label: "20", value: 176 },
        ]}
      />
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Artifact heading |
| `data` | `{ label: string; value: number }[]` | — | Points to chart; empty data renders a printed empty state |
| `kind` | `"bar" \| "line"` | `"bar"` | Series rendering |
| `version` | string | — | Revision badge in the artifact header |
| `className` | string | — | Additional classes merged onto the artifact root |

## Accessibility

- Generated content keeps a labelled container; interactive results announce their state in text.
- Version labels are real text, so a revision is never identified by position alone.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach the artifact's controls.

## Motion

- Charts animate once on mount — bars grow / the line draws over a single 300ms eased pass, never looping — and render their final values immediately under `prefers-reduced-motion` (Recharts is JS-driven, so the component gates `isAnimationActive` explicitly). The last bar uses `--brand` as the indicator, paired with the printed `LAST <value>` footer; every point is also listed as screen-reader text.
- The example autoplays the weekly chart between bar and line every ~2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Agent-returned interfaces inside chat.
- Artifacts are versioned: label the revision.

## When not to use

- When a plain answer is clearer — generated UI is for interactive results.

## Related

- [`image-artifact`](#/docs/image-artifact) — Image artifact
- [`code-artifact`](#/docs/code-artifact) — Code artifact
