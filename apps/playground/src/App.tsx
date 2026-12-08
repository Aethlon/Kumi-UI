import { useState, type ComponentType } from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { Switch } from "@kumi/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kumi/ui/tooltip"

const ITEMS = ["Button", "Badge", "Input", "Switch", "Progress", "Tooltip"] as const
type Item = (typeof ITEMS)[number]

function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  )
}

function InputDemo() {
  return (
    <div className="grid w-80 max-w-full gap-3">
      <Input placeholder="Type something" />
      <Input type="email" defaultValue="hello@kumi.dev" />
      <Input placeholder="Disabled" disabled />
    </div>
  )
}

function SwitchDemo() {
  const [on, setOn] = useState(true)
  return (
    <div className="flex flex-col gap-4 text-sm">
      <label className="flex items-center gap-3">
        <Switch checked={on} onCheckedChange={setOn} />
        <span className="text-muted-foreground">{on ? "On" : "Off"}</span>
      </label>
      <label className="flex items-center gap-3">
        <Switch size="sm" defaultChecked />
        <span className="text-muted-foreground">Small, checked</span>
      </label>
      <label className="flex items-center gap-3">
        <Switch disabled />
        <span className="text-muted-foreground">Disabled</span>
      </label>
    </div>
  )
}

function ProgressDemo() {
  return (
    <div className="grid w-80 max-w-full gap-6">
      {[35, 72, 100].map((value) => (
        <Progress key={value} value={value}>
          <ProgressLabel>Progress {value}%</ProgressLabel>
          <ProgressValue>{(_, v) => `${v ?? 0}%`}</ProgressValue>
        </Progress>
      ))}
    </div>
  )
}

function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
            <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

const DEMOS: Record<Item, ComponentType> = {
  Button: ButtonDemo,
  Badge: BadgeDemo,
  Input: InputDemo,
  Switch: SwitchDemo,
  Progress: ProgressDemo,
  Tooltip: TooltipDemo,
}

export default function App() {
  const [active, setActive] = useState<Item>("Button")
  const Active = DEMOS[active]
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40 px-6 py-5">
        <h1 className="text-2xl font-semibold tracking-tight">kumi. UI playground</h1>
        <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          six core components, minimal states
        </p>
      </header>
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-8 sm:flex-row">
        <nav className="flex shrink-0 flex-col gap-1 sm:w-44">
          {ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActive(item)}
              aria-pressed={active === item}
              className={`rounded-lg px-3 py-2 text-left text-sm outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 ${
                active === item
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <main className="min-w-0 flex-1">
          <div className="rounded-2xl border border-border/40 bg-card p-8 shadow-[var(--shadow-surface)]">
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {active}
            </p>
            <Active />
          </div>
        </main>
      </div>
    </div>
  )
}