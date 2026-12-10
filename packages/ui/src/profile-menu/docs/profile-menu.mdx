# Profile menu

Avatar menu with account details, profile completion and account actions. Built on the Base UI Menu primitive so arrow traversal, typeahead, Escape and focus restore work out of the box.

## Installation

```bash
npx shadcn@latest add @kumi/profile-menu
```

## Usage

```tsx
import { ProfileMenu } from "@kumi/ui/profile-menu"

export default function ProfileMenuDemo() {
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)]">
        <span className="text-sm font-normal text-foreground">Acme workspace</span>
        <ProfileMenu
          user={{
            name: "Ada Merritt",
            email: "ada@acme.example",
            initials: "AM",
            plan: "TEAM",
          }}
          profileCompletion={60}
          onSelect={(item) => setLastAction(item.label)}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {lastAction ? `LAST ACTION — ${lastAction.toUpperCase()}` : "OPEN THE AVATAR MENU"}
      </p>
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` moves to the avatar trigger; `Enter / Space / ArrowDown` opens the menu; arrows traverse items (`data-highlighted`), `Home / End` jump, `Enter / Space` activate, `Escape` closes and restores focus to the trigger.
- Items are at least 44px tall on touch screens; the popup is capped at `calc(100vw - 1.5rem)` and scrolls inside at 390px.

## Motion

- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`button`](#/docs/button) — Button
- [`button-group`](#/docs/button-group) — Button group
