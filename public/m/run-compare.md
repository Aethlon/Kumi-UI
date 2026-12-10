# Run Compare

A two-run summary: both run identities up top, one row per metric, and a delta badge per differing row.

## When to use

- Use it to answer "is the candidate actually better than baseline?" after two runs of the same prompt.
- Do not use it for line-level output diffs — that is a diff viewer, not a metrics summary.

## Install

```tsx
import { RunCompare } from "@kumi/ui/run-compare"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| left / right | RunCompareSide | — | `{id, label, steps?, tokens?, cost?, durationSeconds?}` |
| rows | RunCompareRow[] | derived | Explicit `{label, left, right, delta?, invert?}` rows |
| initialHighlightDiffs | boolean | true | Whether differing rows are highlighted with deltas |
| onHighlightChange | (highlight) => void | — | Fires when the toggle changes |

## Accessibility

- Values are text in reading order (label, left, right); delta direction is an icon plus signed text, never colour alone.
- The highlight toggle is a real `Checkbox` with a visible label, and hiding deltas removes them from the tree.

## Do / Don't

- Do keep both sides on the same prompt/settings — a compare across different inputs misleads.
- Don't chase deltas on identical rows; identical rows intentionally show no badge.

## Motion

- Metric rows cascade in on mount (30ms stagger) and delta badges pop when the highlight toggle changes.
- Row highlight and the checkbox label tween at 150ms; the toggle row keeps a 44px touch target on phones.
- Reduced motion renders the final comparison with every reveal collapsed.
