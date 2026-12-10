# App Header

The persistent top bar of an application: brand on the left, primary navigation in the middle, search and telemetry meta, and actions (notifications, avatar) on the right. Sticky by default, opaque matte `bg-background`, and finished with a bottom hairline (`border-border/35`) — no backdrop blur, no glass.

## When to use

- Use it once per app shell, above the main content region.
- Do not use it for page titles — use `page-header` inside the content area instead.

## Installation

```bash
npx shadcn@latest add @kumi/app-header
```

## Usage

```tsx
import { AppHeader, AppHeaderNavLink, AppHeaderSearch } from "@kumi/ui/app-header"
import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

<AppHeader
  title="Kumi Console"
  subtitle="Workspace"
  nav={
    <>
      <AppHeaderNavLink href="/overview" active>Overview</AppHeaderNavLink>
      <AppHeaderNavLink href="/runs">Runs</AppHeaderNavLink>
    </>
  }
  search={<AppHeaderSearch aria-label="Search runs" placeholder="Search runs…" />}
  meta="ENV / PRODUCTION"
  actions={
    <>
      <Button variant="outline" size="sm">
        Notify <Badge variant="secondary">2</Badge>
      </Button>
      <Avatar size="sm"><AvatarFallback>JK</AvatarFallback></Avatar>
    </>
  }
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `ReactNode` | — | Brand slot; falls back to `title`/`subtitle` |
| `title` / `subtitle` | `string` | — | Wordmark lines when `brand` is omitted |
| `nav` | `ReactNode` | — | Primary navigation; hidden below `md` |
| `navLabel` | `string` | `"Primary"` | Accessible name of the nav landmark |
| `search` | `ReactNode` | — | Search slot between nav and actions; hidden below `sm` |
| `actions` | `ReactNode` | — | Trailing actions slot |
| `meta` | `ReactNode` | — | Telemetry slot shown on `lg` and up |
| `variant` | `"default" \| "bordered" \| "muted"` | `"bordered"` | Surface treatment |
| `sticky` | `boolean` | `true` | Pins the bar to the top of the viewport |
| `children` | `ReactNode` | — | Center content when no `nav` is given |

Subcomponents:

- `AppHeaderBrand`, `AppHeaderNav`, `AppHeaderMeta`, `AppHeaderActions` — layout slots for fully composed headers.
- `AppHeaderNavLink` — nav anchor with an `active` prop: it applies the muted pill fill and sets `aria-current="page"` (a consumer-supplied `aria-current` wins and is styled the same way).
- `AppHeaderSearch` — `role="search"` wrapper with a phosphor search icon and the `Input` primitive; forwards standard input props (`value`, `onChange`, `placeholder`, `aria-label`, …). Hidden below `sm` so the bar fits a 390px viewport.

## Variants

- `variant="muted"` tints the bar with `bg-muted/40` for a recessed global chrome.
- `sticky={false}` opts out of pinning (e.g. inside a scrolling preview frame).

## Accessibility

- Renders a native `<header>` landmark; the nav slot is a labelled `<nav>`.
- `AppHeaderNavLink` and `AppHeaderSearch` keep visible `focus-visible:ring-3 focus-visible:ring-ring/50` rings and never remove outlines without a replacement.
- The active link exposes `aria-current="page"`; the search input needs an `aria-label`.
- Nav, search, and meta collapse at small widths instead of overflowing (usable at 390px and 320px).
- Color transitions use `--ease-snappy` and collapse under `motion-reduce`.

## Motion

- Nav links tween background, color and a `0.98` press scale over 200ms with `--ease-snappy`; the active pill keeps its `aria-current` state.
- On coarse pointers nav links and the search field grow to 44px targets (`pointer-coarse:min-h-11`) without changing desktop geometry.
- The living example autoplays the active item every ~2.6s: it pauses on hover/focus, hands over permanently on the first interaction, and stays static under `prefers-reduced-motion`.
- All transitions collapse under the global reduced-motion rules.

## Do / Don't

- Do keep actions to global concerns (search, account, notifications).
- Don't put page-specific CTAs here — they belong in `page-header`.
- Don't nest a second `app-header` inside page content.
- Don't reach for `backdrop-blur` — the bar is intentionally opaque `bg-background`.
