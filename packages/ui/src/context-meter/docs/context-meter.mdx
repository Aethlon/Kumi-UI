import { ContextMeter } from "@kumi/ui/context-meter"

# ContextMeter

ContextMeter shows how much of an agent's token window is already spoken for: a micro label, a data-face counter such as `68.4K / 128K`, a percentage, and a single bar. At 75 percent or more the percentage and bar turn amber, and at 90 percent they turn rose, so a run approaching its limit warns before it has to be compacted or cut short.

Use it in the composer header, run sidebar, or agent detail view while a conversation is in flight. Optional segments split the bar into what is consuming the window — files, conversation, memory, tools — so the user can see whether trimming history or dropping context would actually help.

## Installation

```bash
npx shadcn@latest add @kumi/context-meter
```

## Usage

```tsx
import { ContextMeter } from "@kumi/ui/context-meter"

<ContextMeter used={68400} total={128000} />
<ContextMeter
  used={102000}
  total={128000}
  segments={[
    { label: "Files", tokens: 25600, color: "var(--rx-sky)" },
    { label: "Memory", tokens: 17900, color: "var(--brand)" },
  ]}
/>
```

<div className="mt-6 grid max-w-sm gap-6">
  <ContextMeter used={68400} total={128000} />
  <ContextMeter used={102000} total={128000} segments={[{ label: "Files", tokens: 25600, color: "var(--rx-sky)" }, { label: "Conversation", tokens: 15400, color: "var(--rx-emerald)" }, { label: "Memory", tokens: 17900, color: "var(--brand)" }, { label: "Tools", tokens: 9500, color: "var(--rx-amber)" }]} />
</div>

## API

- `used` — required. Tokens currently in the window.
- `total` — required. Window capacity in tokens. Counts format compactly: `128000` reads as `128K`.
- `label` — the micro label above the bar, also the progressbar accessible name. Defaults to `Context`.
- `segments` — optional `ContextSegment` array. When provided, the bar stacks proportionally and a legend lists each label with its token count. Segment totals should add up to `used`.
- `segment.label` — legend text and the bar segment title.
- `segment.tokens` — tokens contributed by this segment.
- `segment.color` — optional CSS colour for the segment. Defaults to the brand token. Reach for reactive hues (`var(--rx-sky)` and friends) to tell segments apart.
- `ContextSegment` — the exported segment type.
- `className` — additional classes merged onto the root element.

The root exposes the reading as data attributes for consumers styling around it: `data-state` (`ok`, `warning` at 75 percent or more, `critical` at 90) and `data-percent`.

## Accessibility

The bar is a real progressbar with `aria-valuenow`, `aria-valuemin` of 0, `aria-valuemax` of 100, and an `aria-label` taken from `label`. The counter and percentage are plain text, so the value never depends on reading the bar. Segment colours are always paired with legend labels and counts, and each segment also carries a `title` with its token count. The warning state changes the percentage text colour and adds no meaning that the number does not already carry.

## Motion

Bar widths transition over 500ms with the smooth ease whenever `used` or the segment tokens change, so a growing conversation fills the meter gradually instead of jumping. The counter text updates instantly. Under reduced motion the global rules collapse the width transition. There is no pulse at the warning threshold — amber text is the whole alarm.

## When to use

- Beside the PromptComposer or in a run sidebar, tracking one live conversation.
- Segmented, when users can act on the breakdown: drop files, clear memory, trim history.
- Long-running agents where watching the window approach its limit prevents a hard stop.

## When not to use

- Generic file-upload or storage quotas — use Progress, which has no token semantics.
- Cost, billing, or rate-limit displays — use Stat or a metric card with currency units.
- Task completion percentages — ContextMeter measures capacity consumed, not work done.
