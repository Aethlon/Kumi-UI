# Scroll spy

Section rail that tracks the section in view, with smooth jumps. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/scroll-spy
```

## Usage

```tsx
import { ScrollSpy } from "@kumi/ui/scroll-spy"

export default function ScrollSpyDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-full max-w-md items-start gap-6">
      <ScrollSpy
        sections={SECTIONS}
        containerRef={containerRef}
        className="shrink-0 pt-1"
      />
      <div
        ref={containerRef}
        className="h-56 min-w-0 flex-1 overflow-y-auto rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]"
      >
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-2 pb-16">
            <h3 className="pb-2 text-sm font-semibold text-foreground">
              {section.label}
            </h3>
            <p className="text-sm font-normal text-muted-foreground">
              Scroll this panel and the rail tracks the section in view. Click an
              entry to jump straight to it.
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Landmarks and aria-current mark the active destination; menus and lists follow the ARIA authoring practices patterns.
- Keyboard order follows visual order; collapsed groups expose aria-expanded.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the navigation region; `↑ ↓ ← →` — Move between items where the pattern uses roving focus.

## Motion

- Selection indicators glide with the layout duration (450ms, ease-smooth); hover shifts are a few pixels at most.
- Panels expand via grid-template-rows so content height animates without jumps.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`mega-menu`](#/docs/mega-menu) — Mega menu
- [`floating-action-button`](#/docs/floating-action-button) — Floating action button

## Interaction

- Entries are 44px tall, press/depress with `active:scale-[0.98]`, and tween background/color over 200ms `--ease-snappy` on hover, focus and active.
- The active `--brand` bar scales/fades in (`data-state="active" | "inactive"`) alongside the printed label and `aria-current`.
- Clicking scrolls smoothly to the section (instant under `prefers-reduced-motion`). The example autoplays that scroll every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.
