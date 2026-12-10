# Template Picker

Search templates, select one from a radiogroup, preview its body, then use it.

## Install

```tsx
import { TemplatePicker } from "@kumi/ui/template-picker"
```

## Usage

```tsx
const [id, setId] = React.useState("release")
<TemplatePicker value={id} onValueChange={setId} onTemplateSelect={(t) => insert(t.body)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Templates"` | Visible picker label |
| `value` / `defaultValue` | string | first template | Controlled selected template id |
| `onValueChange` | `(id: string) => void` | — | Called when selection changes |
| `onTemplateSelect` | `(template) => void` | — | Called by "Use template" |
| `templates` | `{ id, title, description?, body, category? }[]` | starter set | Templates offered |
| `disabled` | boolean | `false` | Disables search and selection |

## Motion & mobile

- Template rows are 44px minimum, press at `scale-[0.98]` over 150ms `--ease-snappy`, and the selected row’s icon tile turns brand while its check pops in — the printed selected title in the badge always carries the same meaning.
- The preview re-pops (`s02-pop-in`) on selection change and its body scrolls internally (`overscroll-contain`); the grid is single-column on phones.

## Accessibility

- Templates are a `radiogroup` of `radio` buttons with `aria-checked`.
- The selected title badge and preview update in an `aria-live` region.
- Search filters by title, description, and category.

## Do / Don't

- Do keep `body` strings renderable as plain text/Markdown.
- Don't treat selection as applying — "Use template" is the explicit commit.
