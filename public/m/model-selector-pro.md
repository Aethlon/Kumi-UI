# Model Selector Pro

Searchable, provider-grouped model select with context, price, and latency meta for the selection.

## Motion

- The selected-model meta line re-stages on every change (staggered chips, popping check).
- Search clear and select rows keep 150ms eased hover/press states, and touch targets grow to 44px.
- Reduced motion collapses the staging to the final line.

## When to use

- Use it when choosing a model needs search plus price/latency context before committing.
- Do not use it for a plain untiered list (use Model Selector) or a model catalogue (use Model List).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `ModelSelectorProModel[]` | — | `value`, `label`, optional `provider`, `tier`, `contextWindow`, prices per 1M, `latencyMs`, `disabled` |
| `value` / `defaultValue` | `string` | — | Controlled or initial selection |
| `onValueChange` | `(value, model) => void` | — | Fired on selection with the resolved model |
| `placeholder` | `string` | `Select model` | Trigger placeholder |
| `searchPlaceholder` | `string` | `Search models…` | Search input placeholder |
| `label` | `string` | `Model` | Field label and trigger aria-label |
| `disabled` | `boolean` | `false` | Disables search and select |
| `showMeta` | `boolean` | `true` | Show the selected-model meta line |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- Search is a labelled input; filtering never removes the current selection from the trigger.
- The select keeps Base UI keyboard semantics; items use `data-highlighted` styling from the Select primitive.
- The meta line is `aria-live="polite"`, so selection changes are announced.
- An empty search renders a "No models match your search." empty option.

## Do / Don't

- Do keep `value`s stable and unique, and mark retired models `disabled` instead of removing them.
- Don't hide price or context behind the selection if users need them to choose — put them on the model.
