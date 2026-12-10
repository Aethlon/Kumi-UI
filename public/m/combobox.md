# Combobox

Type-to-filter single selection with keyboard support. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/combobox
```

## Usage

```tsx
import { Combobox, type ComboboxItemOption } from "@kumi/ui/combobox"

export default function ComboboxDemo() {
  const [relay, setRelay] = useState<string | null>(null)

  return (
    <div className="grid max-w-xs gap-4">
      <Field label="Target relay">
        <Combobox
          items={RELAYS}
          value={relay}
          onValueChange={setRelay}
          placeholder="Search relays…"
        />
      </Field>
      <Field label="Zone">
        <Combobox items={ZONES} placeholder="Search zones…" />
      </Field>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {relay ? relay.toUpperCase() : "—"}
      </p>
    </div>
  )
}
```

## API

- `items` — ReadonlyArray&lt;string | ComboboxItemOption&gt;. Required. Options as strings or objects with value, label and optional group.
- `value / defaultValue` — string | null. Selected item id (the object's value, not its label).
- `onValueChange` — (value: string | null) =&gt; void. Called with the chosen id, or null when cleared.
- `placeholder` — string. Input placeholder. Defaults to `"Search…"`.
- `emptyText` — string. Empty-state text when filtering matches nothing. Defaults to `"No results found."`.
- `loading / loadingText` — boolean / string. Spinner row at the top of the popup; sets aria-busy on the group. Defaults to `false / "Loading…"`.
- `disabled` — boolean. Disables the whole control at 50% opacity. Defaults to `false`.
- `open / inputValue (+ defaults, on*Change)` — boolean / string. Controlled popup open state and input text.

## Accessibility

- Combobox semantics from Base UI: aria-expanded, autocomplete and aria-activedescendant track the highlight.
- Clear ("Clear") and open-list ("Open list") buttons carry aria-labels; loading sets aria-busy.
- onValueChange always receives the item id while the input shows the human label.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `↑ ↓` — Move the highlighted option; `Enter` — Select the highlighted option; `Esc` — Close the popup; `Tab` — Commit / close and move focus onward.

## Motion

- Popup enters with s02-menu-in; the group fill and ring transition over 200ms ease-snappy.
- Highlighted items fill with bg-muted — no movement, so typing never chases a sliding list.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Type-to-filter single selection from a longer list — frameworks, models, assignees.
- Items can be bare strings or \{ value, label, group \} objects; grouped items render labelled blocks.

## When not to use

- For a short fixed list with no typing — use Select.
- For multiple selections — use Multi Select.

## Related

- [`native-select`](#/docs/native-select) — Native select
- [`slider`](#/docs/slider) — Slider

## Micro-interactions

- The input group is 44px tall on touch widths with a 120ms snappy fill transition.
- Clear and open-list buttons grow to 40px on touch widths and press at scale(0.98) over 120ms.
- Items are 44px rows on touch widths; highlighted items translate 2px with a tint over 150ms and press at scale(0.98). The selected check pops in over 250ms.