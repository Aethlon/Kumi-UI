import { useEffect, useState } from "react"
import { Database, Gear, Play, SignOut } from "@phosphor-icons/react"

import { Section } from "@/showcase/Section"
import { DemoCard } from "@/showcase/DemoCard"
import { CopyButton } from "@/showcase/CopyButton"

import { Button } from "@/components/ui/button"
import { CountUp } from "@/components/ui/count-up"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
} from "@/components/ui/bubble"
import { RadialProgress } from "@/components/ui/radial-progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Stat } from "@/components/ui/stat"
import { Stepper } from "@/components/ui/stepper"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ChevronDownIcon } from "@/lib/icons"

const runLogs = [
  "08:41:32 / DISPATCH PB-09",
  "08:41:40 / VECTOR SEARCH 128 CHUNKS",
  "08:41:43 / TOOL CALL fetch_telemetry",
  "08:41:45 / POLICY CHECK RBAC GRANTED",
  "08:41:48 / RESPONSE STREAM OPEN",
  "08:41:52 / RETRY BACKOFF 0.4S",
  "08:41:56 / TOOL CALL write_manifest",
  "08:42:01 / TRACE #9F2 COMMITTED",
  "08:42:06 / HEARTBEAT 128 ONLINE",
  "08:42:11 / QUEUE DEPTH 03",
  "08:42:16 / CACHE HIT 91.4%",
  "08:42:22 / PLAYBOOK PB-09 CLOSED",
]

function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger
        render={
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 outline-hidden transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="font-dotmatrix text-xs text-foreground">
              RELAY-0420
            </span>
            <ChevronDownIcon className="size-3.5 text-muted-foreground" />
          </button>
        }
      />
      <HoverCardContent align="start">
        <div className="grid gap-2.5">
          <div>
            <p className="font-normal text-sm text-foreground">
              Relay 0420
            </p>
            <p className="mt-0.5 font-normal text-xs text-muted-foreground">
              Primary uplink channel / bay 2
            </p>
          </div>
          <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
            <p>STATE / ACTIVE</p>
            <p>THROTTLE / 62%</p>
            <p>LAST SEEN / 08:41:32</p>
          </div>
          <CopyButton value="RELAY-0420" className="h-7 w-full text-xs" />
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle defaultPressed>Mirror</Toggle>
      <Toggle aria-label="Bold">Bold</Toggle>
      <Toggle variant="outline" size="sm">
        Compact
      </Toggle>
    </div>
  )
}

function ToggleGroupDemo() {
  return (
    <ToggleGroup defaultValue={["today"]}>
      <ToggleGroupItem value="all">All</ToggleGroupItem>
      <ToggleGroupItem value="today">Today</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  )
}

function StepperDemo() {
  return (
    <Stepper
      steps={["Dispatch", "Vector search", "Policy check", "Response"]}
      current={1}
    />
  )
}

function RadialDemo() {
  const [value, setValue] = useState(62)
  useEffect(() => {
    const id = window.setInterval(
      () => setValue((v) => (v >= 100 ? 30 : v + 1)),
      90
    )
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="flex flex-wrap items-start gap-8">
      <RadialProgress value={value} accent label="LIVE UPLINK" />
      <RadialProgress value={38} label="BUFFER" />
    </div>
  )
}

function CountUpDemo() {
  return (
    <div className="grid gap-5">
      <div>
        <p className="text-micro">Active agents</p>
        <p className="mt-1 font-dotmatrix text-2xl text-foreground">
          <CountUp value={128} />
        </p>
      </div>
      <div>
        <p className="text-micro">Runs today</p>
        <p className="mt-1 font-dotmatrix text-2xl text-foreground">
          <CountUp value={4096} />
        </p>
      </div>
      <div>
        <p className="text-micro">Avg latency</p>
        <p className="mt-1 font-dotmatrix text-2xl text-foreground">
          <CountUp value="84MS" />
        </p>
      </div>
    </div>
  )
}

function StatDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Stat label="Active agents" value={<CountUp value={128} />} live />
      <Stat
        label="Runs today"
        value={<CountUp value={4096} />}
        delta="+12.4%"
        trend="up"
      />
      <Stat
        label="Avg latency"
        value={<CountUp value={84} />}
        delta="-3.1%"
        trend="down"
      />
      <Stat label="Uplink" value="LIVE" live />
    </div>
  )
}

function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Relay inspector</DrawerTitle>
          <DrawerDescription>
            Live state for the selected relay channel.
          </DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-1 px-4 py-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
          <p>LAST SEEN / 08:41:32</p>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose>
          <Button>Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-44 rounded-xl bg-muted/40 p-2">
      <div className="grid gap-1">
        {runLogs.map((line) => (
          <p key={line} className="rounded-lg px-2 py-1.5 font-dotmatrix text-xs text-muted-foreground">
            {line}
          </p>
        ))}
      </div>
    </ScrollArea>
  )
}

function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        render={
          <div className="flex h-28 items-center justify-center rounded-xl bg-muted/40">
            <span className="text-micro">Right-click this zone</span>
          </div>
        }
      />
      <ContextMenuContent>
        <ContextMenuLabel>RELAY-0420</ContextMenuLabel>
        <ContextMenuItem>
          <Play size={16} weight="light" />
          Run
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Database size={16} weight="light" />
          Inspect telemetry
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <Gear size={16} weight="light" />
          Settings
        </ContextMenuItem>
        <ContextMenuItem variant="destructive">
          <SignOut size={16} weight="light" />
          Delete relay
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function OtpDemo() {
  const [value, setValue] = useState("")
  return (
    <div className="grid gap-4">
      <InputOTP
        maxLength={6}
        value={value}
        onChange={setValue}
        containerClassName="gap-2"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ENTERED / {value || "—"}
      </p>
    </div>
  )
}

function BubbleDemo() {
  return (
    <BubbleGroup>
      <Bubble variant="muted" align="start">
        <BubbleContent>
          <p className="font-normal text-sm">Compiling playbook PB-09…</p>
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          <p className="font-normal text-sm">
            Run it against the staging grid.
          </p>
        </BubbleContent>
      </Bubble>
      <Bubble variant="outline" align="start">
        <BubbleContent>
          <p className="font-normal text-sm">
            Vector search returned 128 chunks in 1.2s.
          </p>
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}

function MicroBlocksSection() {
  return (
    <Section
      id="16 / MICRO BLOCKS"
      title="Micro blocks"
      description="The smaller building blocks — hover cards, toggles, steppers, drawers, scroll areas, OTP fields, chat bubbles and more."
      cols={2}
    >
      <DemoCard label="HOVER CARD">
        <HoverCardDemo />
        <p className="mt-4 font-normal text-sm text-muted-foreground">
          Hover the relay — the preview card carries live state and a copy
          action.
        </p>
      </DemoCard>
      <DemoCard label="TOGGLE">
        <ToggleDemo />
      </DemoCard>
      <DemoCard label="TOGGLE GROUP">
        <ToggleGroupDemo />
      </DemoCard>
      <DemoCard label="STEPPER">
        <StepperDemo />
      </DemoCard>
      <DemoCard label="RADIAL PROGRESS">
        <RadialDemo />
      </DemoCard>
      <DemoCard label="COUNT UP">
        <CountUpDemo />
        <p className="mt-5 font-normal text-sm text-muted-foreground">
          Eased counters — cubic-out tween, no springs.
        </p>
      </DemoCard>
      <DemoCard label="STAT" className="md:col-span-2">
        <StatDemo />
      </DemoCard>
      <DemoCard label="DRAWER">
        <DrawerDemo />
      </DemoCard>
      <DemoCard label="SCROLL AREA">
        <ScrollAreaDemo />
      </DemoCard>
      <DemoCard label="CONTEXT MENU">
        <ContextMenuDemo />
      </DemoCard>
      <DemoCard label="INPUT OTP">
        <OtpDemo />
      </DemoCard>
      <DemoCard label="BUBBLES">
        <BubbleDemo />
      </DemoCard>
    </Section>
  )
}

export { MicroBlocksSection }
