import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"

# Tabs

Tabs switch between peer panels of related content in the same place. They are built on the Base UI tabs primitive, restyled to Kumi: a muted pill list with a sliding indicator, or a quiet `line` list with a hairline marker. Arrow-key navigation, roving tabindex, and panel association come from the primitive.

Use Tabs to organise one surface into scrutable views — Overview, Telemetry, Logs — where every panel is equally likely and switching should not change the page. The active tab is controlled with `value` and `onValueChange`, or left uncontrolled with `defaultValue`.

## Installation

```bash
npx shadcn@latest add @kumi/tabs
```

## Usage

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList variant="line">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="logs">Logs</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview panel.</TabsContent>
</Tabs>
```

<div className="mt-6 max-w-md">
  <Tabs defaultValue="overview">
    <TabsList variant="line">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
      <TabsTrigger value="logs">Logs</TabsTrigger>
    </TabsList>
    <TabsContent value="overview" className="mt-5"><p className="font-normal text-sm text-muted-foreground">System overview with live aggregate state.</p><p className="mt-2 font-dotmatrix text-xs text-muted-foreground">NODES / 12 — RELAYS / 4</p></TabsContent>
    <TabsContent value="telemetry" className="mt-5"><p className="font-normal text-sm text-muted-foreground">Streaming values from active relay channels.</p><p className="mt-2 font-dotmatrix text-xs text-muted-foreground">UPLINK / 99.2% — JITTER / 0.4MS</p></TabsContent>
    <TabsContent value="logs" className="mt-5"><p className="font-normal text-sm text-muted-foreground">Recent operator and system events.</p><p className="mt-2 font-dotmatrix text-xs text-muted-foreground">LAST EVENT / 08:41:32</p></TabsContent>
  </Tabs>
</div>

Each `TabsTrigger` needs a `value` that matches exactly one `TabsContent` `value`. Labels stay short, parallel, and sentence-case — they are navigation, not sentences.

## API

- `Tabs` — the root (Base UI `Tabs.Root`). Controlled with `value` / `onValueChange`, uncontrolled with `defaultValue`. `orientation` is `horizontal` (default) or `vertical`; `disabled` disables every tab.
- `TabsList` — the tab bar. `variant` is `default` (muted pill track with a raised active pill) or `line` (transparent track, hairline active marker, wider gap). Defaults to `default`.
- `TabsTrigger` — one tab. Requires a `value` matching its panel. `disabled` removes it from interaction; the active tab is marked with `data-active`.
- `TabsContent` — one panel (Base UI `Tabs.Panel`). Requires the matching `value`. Only the active panel is rendered visible; inactive panels stay mounted but hidden per the primitive.
- `tabsListVariants` — the exported `cva` variant helper for `TabsList`, if a custom list needs the same variants.
- `className` — additional classes merged onto each part. Layout the root as a flex column via the built-in `data-horizontal:flex-col` behaviour.

## Accessibility notes

- Tabs follow the WAI-ARIA tabs pattern: the list is a `tablist`, triggers are `tab` with `aria-selected`, and panels are `tabpanel` linked by `aria-controls`/`id` — all wired by Base UI.
- Left/right arrows (or up/down when vertical) move between tabs with roving tabindex; `Home`/`End` jump to the first/last tab. Disabled tabs are skipped.
- Every panel needs a reachable heading or labelled region so screen-reader users landing in a panel know which view they are in. Keep the trigger labels unique and descriptive.
- Never nest interactive controls inside a trigger, and do not put actions (buttons, menus) on the tab itself — tabs only switch views.

## Motion notes

- The active indicator slides between tabs with a shared `layoutId` layout animation on the gentle `easeSpring` curve — a tween, not spring physics.
- When `prefers-reduced-motion` is set, `useReducedMotion` swaps the sliding indicator for a static span, so the active state changes instantly with no travel.
- Trigger colour transitions run on `ease-snappy`; the `line` variant animates the hairline position the same way. Panels themselves do not animate in — content swaps discretely.
- Focus-visible shows the ring plus outline on the trigger, so keyboard position is never left to the sliding indicator alone.

## When to use / When not to use

**Use Tabs when** one surface holds several peer views of the same thing and the user compares or moves between them often — run detail, settings sections, data tables with alternate views.

**Do not use Tabs when** the choices are steps in a sequence — use a stepper — or when switching tabs would navigate to a different page entirely; use navigation links instead. For a single on/off toggle, use a switch, not two tabs.


## Motion and touch

The sliding indicator tweens with an eased snappy curve, triggers carry 44px touch targets plus press scale, and panels fade in on switch.
