import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"

import {
  ArrowClockwise,
  ArrowRight,
  Bell,
  ChartLine,
  ChatCircle,
  Command as PhosphorCommand,
  Compass,
  Copy,
  Layout,
  Lightning,
  Moon,
  PencilSimple,
  Pulse,
  Radio,
  RocketLaunch,
  Sparkle,
  SquaresFour,
  Stack,
  Sun,
  Table as PhosphorTable,
} from "@phosphor-icons/react"

import { useTheme } from "@/lib/theme"
import { fadeUp, staggerContainer } from "@/lib/motion"
import {
  CheckIcon,
  ChevronUpIcon,
  InfoIcon,
  MoreHorizontalIcon,
  SearchIcon,
  TriangleAlertIcon,
  XIcon,
} from "@/lib/icons"

import type { ChartConfig } from "@/components/ui/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

import { Section } from "@/showcase/Section"
import { DemoCard } from "@/showcase/DemoCard"
import { CascadeText } from "@/showcase/CascadeText"
import { CopyButton } from "@/showcase/CopyButton"
import { WorkShell, ThroughputChart } from "@/showcase/WorkShell"
import { AgentRun } from "@/showcase/AgentRun"
import { AgentConsole } from "@/showcase/AgentConsole"
import { RunDashboard } from "@/showcase/RunDashboard"
import { AuthScreen } from "@/showcase/AuthScreen"
import { ReactiveActions } from "@/showcase/ReactiveActions"
import { MicroBlocksSection } from "@/showcase/MicroBlocksSection"
import {
  NavSidebar,
  type NavGroupData,
} from "@/showcase/NavSidebar"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast, Toaster } from "@/components/ui/toast"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const relays = [
  { id: "#A013F", name: "Reflow oven M2", value: "99.2%", updated: "08:41:32" },
  { id: "USR-2291", name: "Lathe spindle", value: "87.4%", updated: "08:40:12" },
  { id: "#B77C2", name: "Conveyor belt 4", value: "100.0%", updated: "08:38:05" },
  { id: "USR-3108", name: "Press station 9", value: "61.8%", updated: "08:35:47" },
]

const runVolumeConfig = {
  runs: { label: "Runs", color: "var(--chart-1)" },
} satisfies ChartConfig

const runVolumeData = [
  { day: "MON", runs: 240 },
  { day: "TUE", runs: 190 },
  { day: "WED", runs: 320 },
]

const TYPE_SCALES = ["100%", "112.5%", "125%"] as const

function TypeScaleToggle() {
  const [scale, setScale] = useState<(typeof TYPE_SCALES)[number]>("100%")
  return (
    <div className="fixed right-4 bottom-4 z-50 rounded-xl bg-card p-2 shadow-[var(--shadow-modal)]">
      <p className="text-micro px-1.5 pb-1.5">Type scale</p>
      <div className="flex items-center gap-1">
        {TYPE_SCALES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setScale(value)
              document.documentElement.style.fontSize = value
            }}
            className={cn(
              "rounded-md px-2.5 py-1 font-normal text-xs text-muted-foreground outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 hover:text-foreground",
              scale === value && "bg-muted font-normal text-foreground"
            )}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.p variants={fadeUp} className="text-micro">
        Kumi — the agentic ui kit
      </motion.p>
      <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tighter text-foreground md:text-6xl">
        <CascadeText as="span" text="Infrastructure for the " />
        <CascadeText as="span" text="agentic" className="font-emphasis text-aurora" />
        <CascadeText as="span" text=" era " />
        <CascadeText as="span" text="live" className="font-emphasis text-aurora" />
      </h1>
      <motion.p
        variants={fadeUp}
        className="mt-6 max-w-2xl font-normal text-lg text-muted-foreground"
      >
        A matte, borderless system for building agentic products. Every
        surface is token-driven, every motion is an eased tween, and one
        accent hue is reserved for what is live.
      </motion.p>
      <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
        <Button>Explore the system</Button>
        <Button variant="secondary" data-icon="inline-end">
          Run an agent
          <ArrowRight weight="light" />
        </Button>
      </motion.div>
      <motion.div
        variants={fadeUp}
        className="mt-14 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
      >
        <div>
          <p className="text-micro">Components</p>
          <p className="mt-1 font-dotmatrix text-2xl text-foreground">40+</p>
        </div>
        <div>
          <p className="text-micro">Reactive actions</p>
          <p className="mt-1 font-dotmatrix text-2xl text-foreground">56</p>
        </div>
        <div>
          <p className="text-micro">Springs</p>
          <p className="mt-1 font-dotmatrix text-2xl text-foreground">00</p>
        </div>
        <div>
          <p className="text-micro">Status</p>
          <Badge className="mt-1.5 bg-brand/10 font-dotmatrix text-brand">
            LIVE
          </Badge>
        </div>
      </motion.div>
    </motion.div>
  )
}

function CascadeDemo() {
  const [seed, setSeed] = useState(0)
  return (
    <div className="flex items-center gap-4">
      <CascadeText
        key={seed}
        as="p"
        text="Agentic by design"
        delay={0.1}
        className="text-2xl font-semibold tracking-tight text-foreground"
      />
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setSeed((seed) => seed + 1)}
        aria-label="Replay cascade"
      >
        <ArrowClockwise weight="light" />
      </Button>
    </div>
  )
}

function BrandSection() {
  return (
    <Section
      id="01 / BRAND"
      title="Brand identity"
      description="One accent hue, reserved for live, agentic, data. Everything else stays matte and monochrome."
      cols={2}
    >
      <DemoCard label="ACCENT HUE">
        <div className="grid gap-5">
          <p className="text-brand text-3xl font-normal tracking-tight">
            Live systems
          </p>
          <p className="text-brand text-lg font-normal">Agentic runs</p>
          <p className="text-brand text-sm">Telemetry in motion</p>
          <p className="text-sm font-normal text-muted-foreground">
            Emphasis shifts with color, not weight — and never a gradient.
          </p>
        </div>
      </DemoCard>
      <DemoCard label="ACCENT SURFACE">
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="size-3 rounded-full bg-brand" />
            <span className="h-2 w-40 rounded-full bg-muted" />
            <span className="h-8 w-24 rounded-lg bg-muted" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-brand/10 font-dotmatrix text-brand">
              LIVE
            </Badge>
            <Badge variant="outline" className="font-dotmatrix">
              REC
            </Badge>
            <Badge variant="ghost" className="font-dotmatrix">
              IDLE
            </Badge>
          </div>
          <p className="font-normal text-sm text-muted-foreground">
            A 10% tint is the loudest the accent ever gets. No glows, no
            fills.
          </p>
        </div>
      </DemoCard>
      <DemoCard label="CASCADE">
        <CascadeDemo />
        <p className="mt-5 font-normal text-sm text-muted-foreground">
          Characters stagger in from below, 0.03s apart, on an eased tween.
        </p>
      </DemoCard>
      <DemoCard label="TOKENS" className="md:col-span-2">
        <div className="grid gap-3 font-dotmatrix text-xs text-muted-foreground md:grid-cols-2">
          <p>BRAND / TEXT-BRAND</p>
          <p>BRAND-FOREGROUND</p>
          <p>BG-BRAND / 10% TINT MAX</p>
          <p>CHART-2 / SERIES HIGHLIGHT</p>
        </div>
        <p className="mt-4 max-w-xl font-normal text-sm text-muted-foreground">
          Brand means live, agentic, data emphasis. Never buttons, never
          large surfaces, never bulk type.
        </p>
      </DemoCard>
    </Section>
  )
}

function ShellSection() {
  return (
    <Section
      id="02 / WORK SHELL"
      title="Work shell"
      description="A full application shell — collapsible sidebar, command palette, live stats, charts and an agent timeline."
    >
      <WorkShell />
    </Section>
  )
}

function AgenticSection() {
  return (
    <Section
      id="03 / AGENTIC"
      title="Agentic"
      description="A live agent conversation, a run event timeline with progress, and the marker family."
      cols={2}
    >
      <AgentRun />
      <DemoCard label="TIMELINE / RUN EVENTS" className="md:h-[560px]">
        <div className="mb-6 grid gap-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground">
              RUN / #2048
            </span>
            <Badge className="bg-brand/10 font-dotmatrix text-brand">
              LIVE
            </Badge>
          </div>
          <Progress value={60} className="w-full" />
          <div className="flex items-center justify-between">
            <span className="text-micro">Run progress</span>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              3 / 5 STEPS
            </span>
          </div>
        </div>
        <Timeline>
          <TimelineItem>
            <TimelineMarker data-complete />
            <TimelineContent>
              <div className="flex items-baseline justify-between gap-3">
                <TimelineTime>08:41:32</TimelineTime>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  0.8S
                </span>
              </div>
              <TimelineTitle>Dispatch</TimelineTitle>
              <TimelineDescription>
                Playbook PB-09 compiled from the vector store.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker data-running />
            <TimelineContent>
              <div className="flex items-baseline justify-between gap-3">
                <TimelineTime>08:41:40</TimelineTime>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  1.2S
                </span>
              </div>
              <TimelineTitle className="text-brand">Vector search</TimelineTitle>
              <TimelineDescription>
                128 chunks retrieved, relevance scoring.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker data-complete />
            <TimelineContent>
              <div className="flex items-baseline justify-between gap-3">
                <TimelineTime>08:41:43</TimelineTime>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  0.4S
                </span>
              </div>
              <TimelineTitle>Tool call</TimelineTitle>
              <TimelineDescription>
                fetch_telemetry on RELAY-0420.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker data-complete />
            <TimelineContent>
              <div className="flex items-baseline justify-between gap-3">
                <TimelineTime>08:41:45</TimelineTime>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  0.3S
                </span>
              </div>
              <TimelineTitle>Policy check</TimelineTitle>
              <TimelineDescription>
                RBAC granted, trace #9F2 open.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <div className="flex items-baseline justify-between gap-3">
                <TimelineTime>08:41:48</TimelineTime>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  0.9S
                </span>
              </div>
              <TimelineTitle>Response</TimelineTitle>
              <TimelineDescription>
                Streamed to the operator console.
              </TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </DemoCard>
      <DemoCard label="MARKER VARIANTS" className="md:col-span-2">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-4">
            <Marker>
              <MarkerIcon>
                <CheckIcon />
              </MarkerIcon>
              <MarkerContent>Run completed in 2.4s</MarkerContent>
            </Marker>
            <Marker role="status">
              <Spinner className="size-3.5" />
              <MarkerContent>Thinking…</MarkerContent>
            </Marker>
          </div>
          <div className="grid gap-4">
            <Marker variant="separator">
              <MarkerContent className="font-dotmatrix text-xs">
                08:41:32 / ROUND 01
              </MarkerContent>
            </Marker>
            <Marker variant="border">
              <MarkerContent className="shimmer">
                Synthesizing response
              </MarkerContent>
            </Marker>
          </div>
        </div>
      </DemoCard>
    </Section>
  )
}

function ChartsSection() {
  return (
    <Section
      id="04 / CHARTS & DATA"
      title="Charts & data"
      description="Token-driven recharts — one monochrome series, one live brand series — plus an empty state."
      cols={2}
    >
      <DemoCard label="THROUGHPUT / 15 MIN" className="md:col-span-2">
        <ThroughputChart showLegend className="h-[300px] w-full" />
      </DemoCard>
      <DemoCard label="RUN VOLUME / WEEK">
        <ChartContainer config={runVolumeConfig} className="h-[260px] w-full">
          <BarChart data={runVolumeData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="runs" radius={4} fill="var(--color-runs)">
              {runVolumeData.map((entry, index) => (
                <Cell
                  key={entry.day}
                  fill={
                    index === 2 ? "var(--chart-2)" : "var(--color-runs)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <p className="mt-4 font-normal text-sm text-muted-foreground">
          Two monochrome bars, one brand bar for the live day.
        </p>
      </DemoCard>
      <DemoCard label="EMPTY STATE">
        <Empty className="h-[260px]">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Stack size={16} weight="light" />
            </EmptyMedia>
            <EmptyTitle>No telemetry yet</EmptyTitle>
          </EmptyHeader>
          <EmptyContent>
            <EmptyDescription>
              Runs will appear here once the agent fleet reports in.
            </EmptyDescription>
            <Button size="sm" variant="outline">
              Configure source
            </Button>
          </EmptyContent>
        </Empty>
      </DemoCard>
    </Section>
  )
}

function ProductSection() {
  return (
    <Section
      id="05 / PRODUCT"
      title="Product demos"
      description="Full product-page compositions — a live agent console, a run dashboard and a sign-in screen."
    >
      <div className="flex flex-col space-y-8">
        <AgentConsole />
        <RunDashboard />
        <AuthScreen />
      </div>
    </Section>
  )
}

function ButtonsSection() {
  return (
    <Section
      id="06 / BUTTONS"
      title="Buttons"
      description="Six variants across four sizes, plus loading, disabled and icon states."
      cols={2}
    >
      <DemoCard label="VARIANTS">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </DemoCard>
      <DemoCard label="SIZES">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Next">
            <ArrowRight weight="light" />
          </Button>
        </div>
      </DemoCard>
      <DemoCard label="STATES" className="md:col-span-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button>
            <Spinner />
            Loading
          </Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
          <Button data-icon="inline-end">
            Deploy relay
            <ArrowRight weight="light" />
          </Button>
          <Button variant="ghost" size="sm" data-icon="inline-end">
            Inspect
            <ArrowRight weight="light" />
          </Button>
        </div>
      </DemoCard>
    </Section>
  )
}

function NoteField() {
  const [note, setNote] = useState("")
  const MAX = 240
  return (
    <div className="grid gap-2">
      <Label htmlFor="notes">Telemetry note</Label>
      <Textarea
        id="notes"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={MAX}
        placeholder="Log observations for the relay operator."
        className="min-h-28"
      />
      <div className="flex items-baseline justify-between">
        <p className="font-normal text-xs text-muted-foreground">
          {note.length >= MAX ? "Limit reached" : "Live character readout"}
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {String(note.length).padStart(3, "0")} / {MAX}
        </p>
      </div>
    </div>
  )
}

function SearchField() {
  const [query, setQuery] = useState("")
  return (
    <InputGroup className="max-w-xs">
      <InputGroupInput
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search relays"
      />
      {query ? (
        <InputGroupButton
          size="icon-xs"
          className="mr-1"
          onClick={() => setQuery("")}
          aria-label="Clear search"
        >
          <XIcon />
        </InputGroupButton>
      ) : (
        <InputGroupAddon align="inline-end">
          <SearchIcon />
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}

function InputsSection() {
  return (
    <Section
      id="07 / INPUTS & FIELDS"
      title="Inputs & fields"
      description="Filled minimal surfaces, an animated dropdown, grouped fields and keyboard keys. font-normal everywhere, caret in brand."
      cols={2}
    >
      <DemoCard label="FIELDS">
        <div className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="callsign">Callsign</Label>
            <Input id="callsign" placeholder="KUMI-02" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="grid">Grid address</Label>
            <Input id="grid" placeholder="AETH.GRID/02" />
          </div>
        </div>
      </DemoCard>
      <DemoCard label="TEXTAREA / CHAR COUNT">
        <NoteField />
      </DemoCard>
      <DemoCard label="SEARCH & FILTER">
        <div className="grid gap-4">
          <SearchField />
          <InputGroup className="max-w-xs">
            <InputGroupInput placeholder="Query" />
            <InputGroupAddon align="inline-end">
              <Kbd>/</Kbd>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup className="max-w-xs">
            <InputGroupInput placeholder="Vector store" />
            <InputGroupButton
              size="icon-xs"
              className="mr-1"
              aria-label="Clear field"
            >
              <XIcon />
            </InputGroupButton>
          </InputGroup>
        </div>
      </DemoCard>
      <DemoCard label="DROPDOWN / SELECT">
        <SelectDemo />
        <p className="mt-4 font-normal text-sm text-muted-foreground">
          Opens on a 0.22s snappy scale-and-settle, exits on a faster curve.
        </p>
      </DemoCard>
      <DemoCard label="GHOST & NUMERIC">
        <div className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="ghost">Ghost field</Label>
            <Input
              id="ghost"
              className="bg-transparent hover:bg-muted/40 focus-visible:bg-muted/40"
              placeholder="Floating input"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="numeric">Power draw</Label>
            <Input
              id="numeric"
              className="font-dotmatrix"
              inputMode="numeric"
              placeholder="0000.00"
            />
          </div>
        </div>
      </DemoCard>
      <DemoCard label="KEYS" className="md:col-span-2">
        <div className="flex flex-wrap items-center gap-3">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>Shift</Kbd>
            <Kbd>S</Kbd>
          </KbdGroup>
          <Kbd>Esc</Kbd>
          <Kbd>Tab</Kbd>
          <Kbd>⌘↵</Kbd>
        </div>
      </DemoCard>
    </Section>
  )
}

function DialogsSection() {
  return (
    <Section
      id="08 / DIALOG & SHEETS"
      title="Dialogs & sheets"
      description="Modal flows with form footers, a destructive confirmation, and a side panel."
      cols={2}
    >
      <DemoCard label="DIALOG">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create relay</DialogTitle>
              <DialogDescription>Register a new relay channel on the grid.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="relay-id">Relay ID</Label>
                <Input id="relay-id" placeholder="RELAY-0420" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="relay-notes">Notes</Label>
                <Textarea id="relay-notes" placeholder="Optional operator note." />
              </div>
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button>Create relay</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoCard>
      <DemoCard label="ALERT DIALOG">
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Delete relay
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete relay?</AlertDialogTitle>
              <AlertDialogDescription>
                This will purge all telemetry for RELAY-0420. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DemoCard>
      <DemoCard label="SHEET" className="md:col-span-2">
        <Sheet>
          <SheetTrigger render={<Button variant="ghost" />}>Open sheet</SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Relay inspector</SheetTitle>
              <SheetDescription>Live state for the selected relay channel.</SheetDescription>
            </SheetHeader>
            <div className="grid gap-1 px-4 font-dotmatrix text-xs text-muted-foreground">
              <p>ID / RELAY-0420</p>
              <p>STATE / ACTIVE</p>
              <p>THROTTLE / 62%</p>
              <p>LAST SEEN / 08:41:32</p>
            </div>
            <SheetFooter>
              <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
              <Button>Apply</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </DemoCard>
    </Section>
  )
}

function OverlaysSection({ onOpenCommand }: { onOpenCommand: () => void }) {
  return (
    <Section
      id="09 / OVERLAYS"
      title="Overlays"
      description="Floating layers: popovers, tooltips, menus and a command palette."
      cols={2}
    >
      <DemoCard label="POPOVER">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Coordinate buffer</PopoverTitle>
              <PopoverDescription>Copy grid coordinates to the relay operator.</PopoverDescription>
            </PopoverHeader>
            <div className="font-dotmatrix text-xs text-muted-foreground">37.42 / -122.08</div>
            <Button size="sm">Copy coordinates</Button>
          </PopoverContent>
        </Popover>
      </DemoCard>
      <DemoCard label="TOOLTIP">
        <TooltipProvider>
          <div className="flex items-center gap-2">
            <TooltipDemoCopy />
            <Tooltip>
              <TooltipTrigger
                render={<Button variant="ghost" size="icon" aria-label="More options" />}
              >
                <MoreHorizontalIcon />
              </TooltipTrigger>
              <TooltipContent>
                More options
                <Kbd>⌘M</Kbd>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </DemoCard>
      <DemoCard label="DROPDOWN MENU">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <MoreHorizontalIcon />
            Actions
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuGroup>
              <DropdownMenuLabel>RELAY-0420</DropdownMenuLabel>
              <DropdownMenuItem>Deploy</DropdownMenuItem>
              <DropdownMenuItem>Inspect telemetry</DropdownMenuItem>
              <DropdownMenuItem>
                <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Delete relay</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoCard>
      <DemoCard label="COMMAND PALETTE" className="md:col-span-2">
        <CommandPaletteDemo onOpen={onOpenCommand} />
      </DemoCard>
    </Section>
  )
}

function TooltipDemoCopy() {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  async function handleCopy() {
    if (copied) return
    try {
      await navigator.clipboard.writeText("37.42 / -122.08")
    } catch {
      /* clipboard unavailable — the morph feedback still plays */
    }
    setCopied(true)
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={copied ? "Copied to buffer" : "Copy coordinates"}
            onClick={handleCopy}
          />
        }
      >
        <span className="relative flex items-center justify-center">
          <motion.span
            className="absolute flex items-center justify-center"
            animate={copied ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <CheckIcon />
          </motion.span>
          <motion.span
            className="flex items-center justify-center"
            animate={copied ? { scale: 0.5, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <Copy size={16} weight="light" />
          </motion.span>
        </span>
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied to buffer" : "Copy coordinates"}</TooltipContent>
    </Tooltip>
  )
}

function CommandPaletteDemo({ onOpen }: { onOpen: () => void }) {
  return (
    <Button variant="outline" className="w-full" onClick={onOpen}>
      <SearchIcon />
      Open command palette
      <Kbd>⌘K</Kbd>
    </Button>
  )
}

function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => onOpenChange(false)}>
              Deploy relay
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">#DEP-01</span>
            </CommandItem>
            <CommandItem onSelect={() => onOpenChange(false)}>
              Pause telemetry
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">#PAU-02</span>
            </CommandItem>
            <CommandItem onSelect={() => onOpenChange(false)}>
              Purge logs
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">#PRG-03</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

function ProgressDemo() {
  const [progress, setProgress] = useState(62)
  useEffect(() => {
    const id = window.setInterval(
      () => setProgress((p) => (p >= 100 ? 0 : p + 2)),
      120,
    )
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="grid gap-6">
      <Progress value={progress} className="w-full">
        <ProgressLabel className="font-normal">Indexing</ProgressLabel>
        <ProgressValue className="font-dotmatrix">
          {(_, value) => `${String(value ?? 0)}%`}
        </ProgressValue>
      </Progress>
      <div className="flex items-baseline gap-3">
        <span className="font-dotmatrix text-4xl text-foreground">{progress}%</span>
        <span className="text-micro">Complete</span>
      </div>
    </div>
  )
}

function DeployButton() {
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle")
  const resetTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  function run() {
    if (status !== "idle") return
    setStatus("pending")
    resetTimer.current = window.setTimeout(() => {
      setStatus("success")
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 1600)
    }, 900)
  }

  return (
    <Button onClick={run} aria-label={status === "idle" ? "Deploy relay" : undefined} className="min-w-36">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          className="flex items-center gap-2"
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          {status === "idle" ? (
            <>
              Deploy relay
              <ArrowRight weight="light" />
            </>
          ) : status === "pending" ? (
            <>
              <Spinner className="size-3.5" />
              Deploying
            </>
          ) : (
            <>
              <CheckIcon />
              Deployed
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </Button>
  )
}

function FeedbackSection() {
  return (
    <Section
      id="10 / FEEDBACK"
      title="Feedback"
      description="Alerts, toasts, skeletons, progress, spinners, status badges and reactive actions."
      cols={2}
    >
      <DemoCard label="ALERTS">
        <div className="grid gap-3">
          <Alert>
            <InfoIcon />
            <AlertTitle>Relay online</AlertTitle>
            <AlertDescription>KUMI-02 reporting nominal across all channels.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>Relay offline</AlertTitle>
            <AlertDescription>Retry window closing. Operator intervention required.</AlertDescription>
          </Alert>
        </div>
      </DemoCard>
      <DemoCard label="TOAST">
        <div className="grid gap-4">
          <p className="font-normal text-sm text-muted-foreground">
            Fires a toast through the module-level toast manager.
          </p>
          <div>
            <Button
              onClick={() =>
                toast.add({
                  title: "Deploy complete",
                  description: "KUMI-02 / REV 2.4.0 is live on the grid.",
                  type: "success",
                })
              }
            >
              Fire toast
            </Button>
          </div>
        </div>
      </DemoCard>
      <DemoCard label="SKELETON">
        <div className="grid gap-3">
          <Skeleton className="h-28 w-full rounded-xl" />
          <div className="grid gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </DemoCard>
      <DemoCard label="PROGRESS">
        <ProgressDemo />
      </DemoCard>
      <DemoCard label="REACTIVE ACTIONS" className="md:col-span-2">
        <div className="flex flex-wrap items-center gap-3">
          <CopyButton value="KUMI-02 / REV 2.4.0" />
          <DeployButton />
        </div>
        <p className="mt-4 font-normal text-sm text-muted-foreground">
          Every action answers with its own completion — copy morphs to a
          check, deploy passes through a pending state before landing. Eased
          tweens only, no springs.
        </p>
      </DemoCard>
      <DemoCard label="SHIMMER & LOADING" className="md:col-span-2">
        <div className="grid gap-5">
          <p className="shimmer font-dotmatrix text-sm">
            SYNTHESIZING RESPONSE
          </p>
          <div className="grid gap-3">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <Skeleton className="size-9 shrink-0 rounded-full" />
                <div className="grid flex-1 gap-2">
                  <Skeleton className="h-3.5 w-1/3" />
                  <Skeleton className="h-3.5 w-2/3" />
                </div>
                <Skeleton className="h-5 w-14 rounded-md" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-5 font-normal text-sm text-muted-foreground">
          Matte surfaces sweep a light streak on an eased tween. Reduced
          motion collapses every shimmer globally.
        </p>
      </DemoCard>
      <DemoCard label="SPINNERS & BADGES" className="md:col-span-2">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Spinner />
            <Spinner className="size-5" />
          </div>
          <Button variant="ghost" size="sm">
            <Spinner className="size-3.5" />
            Syncing
          </Button>
          <Separator orientation="vertical" className="h-8" />
          <div className="flex flex-wrap items-center gap-2">
            <Badge>ONLINE</Badge>
            <Badge variant="secondary">MIRROR</Badge>
            <Badge variant="outline">OUTLINE</Badge>
            <Badge variant="destructive">OFFLINE</Badge>
            <Badge variant="ghost">GHOST</Badge>
            <Badge variant="link">LINK</Badge>
          </div>
        </div>
      </DemoCard>
    </Section>
  )
}

function SelectDemo() {
  const [interval, setInterval] = useState("hourly")
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label className="font-normal">Poll interval</Label>
        <Select value={interval} onValueChange={(v) => setInterval(String(v))}>
          <SelectTrigger className="w-fit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Poll rate</SelectLabel>
              <SelectItem value="realtime">Realtime</SelectItem>
              <SelectItem value="minute">Per minute</SelectItem>
              <SelectItem value="hourly">Hourly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {interval.toUpperCase()}
      </p>
    </div>
  )
}

function SliderDemo() {
  const [level, setLevel] = useState(62)
  return (
    <div className="grid gap-5">
      <div className="flex items-baseline justify-between">
        <span className="font-normal text-sm text-foreground">Throttle</span>
        <span className="font-dotmatrix text-sm text-muted-foreground">{level}%</span>
      </div>
      <Slider
        value={[level]}
        onValueChange={(v) => setLevel(Array.isArray(v) ? (v[0] ?? 0) : v)}
        min={0}
        max={100}
        step={5}
      />
    </div>
  )
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date>()
  return (
    <div className="grid gap-5">
      <DatePicker value={date} onValueChange={setDate} />
      <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
        <p>
          SELECTED /{" "}
          {date
            ? date
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()
            : "—"}
        </p>
        <p>TODAY / {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase()}</p>
      </div>
    </div>
  )
}

function FormsSection() {
  const [telemetry, setTelemetry] = useState(true)
  const [mirror, setMirror] = useState(false)
  const [radio, setRadio] = useState("primary")
  return (
    <Section
      id="11 / FORMS"
      title="Forms"
      description="Selection controls with live state, a date picker and dotmatrix readouts."
      cols={2}
    >
      <DemoCard label="TOGGLES">
        <div className="grid gap-5">
          <div className="flex items-center gap-3">
            <Checkbox id="telemetry" checked={telemetry} onCheckedChange={setTelemetry} />
            <Label htmlFor="telemetry" className="font-normal">
              Enable telemetry
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="mirror" checked={mirror} onCheckedChange={setMirror} />
            <Label htmlFor="mirror" className="font-normal">
              Mirror mode
            </Label>
          </div>
        </div>
      </DemoCard>
      <DemoCard label="DATE PICKER">
        <DatePickerDemo />
      </DemoCard>
      <DemoCard label="RADIO GROUP">
        <RadioGroup value={radio} onValueChange={setRadio}>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="primary" id="r-primary" />
            <Label htmlFor="r-primary" className="font-normal">
              Primary channel
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="mirror" id="r-mirror" />
            <Label htmlFor="r-mirror" className="font-normal">
              Mirror channel
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="archive" id="r-archive" />
            <Label htmlFor="r-archive" className="font-normal">
              Archive channel
            </Label>
          </div>
        </RadioGroup>
      </DemoCard>
      <DemoCard label="SLIDER">
        <SliderDemo />
      </DemoCard>
      <DemoCard label="NATIVE FIELD" className="md:col-span-2">
        <div className="grid max-w-sm gap-2">
          <Label htmlFor="native">Grid address</Label>
          <Input id="native" placeholder="AETH.GRID/02" />
        </div>
      </DemoCard>
    </Section>
  )
}

function NavigationSection() {
  return (
    <Section
      id="12 / NAVIGATION"
      title="Navigation"
      description="Tabs, accordions, breadcrumbs and pagination."
      cols={2}
    >
      <DemoCard label="TABS">
        <Tabs defaultValue="overview">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-5">
            <p className="font-normal text-sm text-muted-foreground">
              System overview with live aggregate state.
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
              NODES / 12 — RELAYS / 4
            </p>
          </TabsContent>
          <TabsContent value="telemetry" className="mt-5">
            <p className="font-normal text-sm text-muted-foreground">
              Streaming values from active relay channels.
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
              UPLINK / 99.2% — JITTER / 0.4MS
            </p>
          </TabsContent>
          <TabsContent value="logs" className="mt-5">
            <p className="font-normal text-sm text-muted-foreground">
              Recent operator and system events.
            </p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
              LAST EVENT / 08:41:32
            </p>
          </TabsContent>
        </Tabs>
      </DemoCard>
      <DemoCard label="ACCORDION">
        <Accordion defaultValue={["what"]}>
          <AccordionItem value="what">
            <AccordionTrigger>What is Kumi?</AccordionTrigger>
            <AccordionContent>
              <p className="font-normal text-sm text-muted-foreground">
                Kumi is a matte monochrome component library built on shadcn and Base UI.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="springs">
            <AccordionTrigger>Does it use springs?</AccordionTrigger>
            <AccordionContent>
              <p className="font-normal text-sm text-muted-foreground">
                No. Every transition is a fixed tween with a snappy or smooth curve.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="theme">
            <AccordionTrigger>Can I flip to light mode?</AccordionTrigger>
            <AccordionContent>
              <p className="font-normal text-sm text-muted-foreground">
                Yes. The theme control in the corner toggles the .light class on the root.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoCard>
      <DemoCard label="BREADCRUMB">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Relays</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Kumi-02</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Telemetry</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoCard>
      <DemoCard label="PAGINATION">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            {[1, 2, 3, 4, 5].map((page) => (
              <PaginationItem key={page}>
                <PaginationLink href="#" isActive={page === 3}>
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </DemoCard>
    </Section>
  )
}

type RelayRow = {
  id: string
  name: string
  state: "ONLINE" | "MIRROR" | "STANDBY"
  uptime: string
  updated: string
}

const relayRows: RelayRow[] = [
  { id: "#A013F", name: "Reflow oven M2", state: "ONLINE", uptime: "99.2%", updated: "08:41:32" },
  { id: "USR-2291", name: "Lathe spindle", state: "MIRROR", uptime: "87.4%", updated: "08:40:12" },
  { id: "#B77C2", name: "Conveyor belt 4", state: "ONLINE", uptime: "100.0%", updated: "08:38:05" },
  { id: "USR-3108", name: "Press station 9", state: "STANDBY", uptime: "61.8%", updated: "08:35:47" },
  { id: "#C0FFE", name: "Curing kiln 1", state: "MIRROR", uptime: "92.1%", updated: "08:33:20" },
  { id: "USR-0417", name: "Weld robot arm", state: "ONLINE", uptime: "98.6%", updated: "08:29:58" },
]

type SortKey = "id" | "name" | "uptime" | "updated"

function DataTableDemo() {
  const [sortKey, setSortKey] = useState<SortKey>("id")
  const [dir, setDir] = useState<"asc" | "desc">("asc")

  const rows = useMemo(() => {
    const sorted = [...relayRows].sort((a, b) =>
      a[sortKey].localeCompare(b[sortKey])
    )
    return dir === "asc" ? sorted : sorted.reverse()
  }, [sortKey, dir])

  function toggle(key: SortKey) {
    if (key === sortKey) {
      setDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setDir("asc")
    }
  }

  function SortHead({
    label,
    k,
    className,
  }: {
    label: string
    k: SortKey
    className?: string
  }) {
    const active = sortKey === k
    return (
      <TableHead className={cn("p-0", className)}>
        <button
          type="button"
          onClick={() => toggle(k)}
          aria-label={`Sort by ${label}`}
          className={cn(
            "group/head flex w-full items-center gap-1.5 rounded-lg px-3 py-2.5 outline-hidden transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
            active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span className="text-micro">{label}</span>
          <ChevronUpIcon
            className={cn(
              "size-3 transition-all duration-200",
              active
                ? dir === "asc"
                  ? "rotate-0 opacity-100 text-brand"
                  : "rotate-180 opacity-100 text-brand"
                : "opacity-0 group-hover/head:opacity-50"
            )}
          />
        </button>
      </TableHead>
    )
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {String(rows.length).padStart(2, "0")} RELAYS
        </p>
        <p className="font-dotmatrix text-xs text-brand">
          SORTED BY / {sortKey.toUpperCase()} {dir === "asc" ? "↑" : "↓"}
        </p>
        <p className="font-normal text-xs text-muted-foreground">
          Click a header to sort — no borders, spacing only.
        </p>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <SortHead label="Relay" k="id" />
            <SortHead label="Name" k="name" />
            <TableHead className="text-micro">State</TableHead>
            <SortHead label="Uptime" k="uptime" />
            <SortHead label="Updated" k="updated" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((relay) => (
            <TableRow key={relay.id}>
              <TableCell className="font-dotmatrix text-muted-foreground">
                {relay.id}
              </TableCell>
              <TableCell className="text-foreground">{relay.name}</TableCell>
              <TableCell>
                <Badge
                  className={cn(
                    "font-dotmatrix",
                    relay.state === "ONLINE" && "bg-brand/10 text-brand",
                    relay.state === "MIRROR" &&
                      "bg-muted text-muted-foreground",
                    relay.state === "STANDBY" &&
                      "bg-transparent text-muted-foreground"
                  )}
                >
                  {relay.state}
                </Badge>
              </TableCell>
              <TableCell className="font-dotmatrix text-foreground">
                {relay.uptime}
              </TableCell>
              <TableCell className="font-dotmatrix text-muted-foreground">
                {relay.updated}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function DataSection() {
  return (
    <Section
      id="13 / DATA"
      title="Data"
      description="Tabular telemetry with data faces for identifiers, values and timestamps — plus a sortable data table."
    >
      <DemoCard label="TELEMETRY / RELAYS">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-micro">Relay</TableHead>
              <TableHead className="text-micro">Name</TableHead>
              <TableHead className="text-micro">Uptime</TableHead>
              <TableHead className="text-micro">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {relays.map((relay) => (
              <TableRow key={relay.id}>
                <TableCell className="font-dotmatrix text-muted-foreground">
                  {relay.id}
                </TableCell>
                <TableCell className="text-foreground">{relay.name}</TableCell>
                <TableCell className="font-dotmatrix text-foreground">
                  {relay.value}
                </TableCell>
                <TableCell className="font-dotmatrix text-muted-foreground">
                  {relay.updated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DemoCard>
      <DemoCard label="SORTABLE / DATA TABLE">
        <DataTableDemo />
      </DemoCard>
    </Section>
  )
}

function CardsSection() {
  return (
    <Section
      id="14 / AVATARS & CARDS"
      title="Avatars & cards"
      description="Identity markers and composed surface cards."
      cols={2}
    >
      <DemoCard label="AVATARS" className="md:col-span-2">
        <div className="grid gap-6">
          <div className="flex items-center gap-3">
            <Avatar size="sm">
              <AvatarFallback>JK</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>SV</AvatarFallback>
            </Avatar>
          </div>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>JK</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>SV</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+4</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </DemoCard>
      <DemoCard label="CARD COMPOSITION" className="md:col-span-2">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-normal">Relay 0420</CardTitle>
              <CardDescription>Primary uplink channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
                <p>STATE / ACTIVE</p>
                <p>THROTTLE / 62%</p>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="ghost" size="sm">
                Inspect
              </Button>
              <Button size="sm">Deploy</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-normal">Laser cutter 09</CardTitle>
              <CardDescription>Fabrication bay station</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-1 font-dotmatrix text-xs text-muted-foreground">
                <p>STATE / STANDBY</p>
                <p>THROTTLE / 0%</p>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="ghost" size="sm">
                Inspect
              </Button>
              <Button variant="outline" size="sm">
                Wake
              </Button>
            </CardFooter>
          </Card>
        </div>
      </DemoCard>
    </Section>
  )
}

function ReactiveSection() {
  return (
    <Section
      id="15 / REACTIVE"
      title="Reactive actions"
      description="56 action buttons, every one answering with its own completion morph — idle, pending, done, reset. No springs."
    >
      <DemoCard label="ACTION GALLERY">
        <ReactiveActions />
      </DemoCard>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="pt-8 pb-4">
      <p className="text-micro">Built on shadcn / base ui — Kumi</p>
      <p className="mt-4 font-dotmatrix text-sm text-foreground">KUMI-02 / REV 2.4.0</p>
      <p className="mt-2 flex items-center gap-2 font-normal text-sm text-muted-foreground">
        <Sparkle size={14} weight="light" />
        No springs. No blur. No bold.
      </p>
    </footer>
  )
}

const NAV_GROUPS: NavGroupData[] = [
  {
    label: "System",
    items: [
      { id: "overview", label: "Overview", icon: SquaresFour },
      { id: "brand", label: "Brand", icon: Sparkle },
      { id: "shell", label: "Work shell", icon: Stack },
    ],
  },
  {
    label: "Agentic",
    items: [
      { id: "agentic", label: "Agentic", icon: Pulse },
      { id: "charts", label: "Charts & data", icon: ChartLine },
      { id: "product", label: "Product demos", icon: RocketLaunch },
    ],
  },
  {
    label: "Building blocks",
    items: [
      { id: "buttons", label: "Buttons", icon: Layout },
      { id: "inputs", label: "Inputs & fields", icon: PencilSimple },
      { id: "dialogs", label: "Dialogs & sheets", icon: ChatCircle },
      { id: "overlays", label: "Overlays", icon: PhosphorCommand },
      { id: "feedback", label: "Feedback", icon: Bell },
      { id: "forms", label: "Forms", icon: Radio },
      { id: "navigation", label: "Navigation", icon: Compass },
      { id: "data", label: "Data", icon: PhosphorTable },
      { id: "cards", label: "Avatars & cards", icon: SquaresFour },
      { id: "blocks", label: "Micro blocks", icon: SquaresFour },
    ],
  },
  {
    label: "Extras",
    items: [{ id: "reactive", label: "Reactive actions", icon: Lightning }],
  },
]

function SectionView({
  id,
  onOpenCommand,
}: {
  id: string
  onOpenCommand: () => void
}) {
  switch (id) {
    case "overview":
      return <Hero />
    case "brand":
      return <BrandSection />
    case "shell":
      return <ShellSection />
    case "agentic":
      return <AgenticSection />
    case "charts":
      return <ChartsSection />
    case "product":
      return <ProductSection />
    case "buttons":
      return <ButtonsSection />
    case "inputs":
      return <InputsSection />
    case "dialogs":
      return <DialogsSection />
    case "overlays":
      return <OverlaysSection onOpenCommand={onOpenCommand} />
    case "feedback":
      return <FeedbackSection />
    case "forms":
      return <FormsSection />
    case "navigation":
      return <NavigationSection />
    case "data":
      return <DataSection />
    case "cards":
      return <CardsSection />
    case "blocks":
      return <MicroBlocksSection />
    case "reactive":
      return <ReactiveSection />
    default:
      return <Hero />
  }
}

function BrowserHeader({
  group,
  label,
  onOpenCommand,
}: {
  group: string
  label: string
  onOpenCommand: () => void
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"
  return (
    <header className="sticky top-0 z-10 flex items-center gap-2 bg-background px-4 py-3">
      <SidebarTrigger />
      <Breadcrumb className="hidden sm:block">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Components</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">{group}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{label}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenCommand}
          className="hidden w-48 justify-between text-muted-foreground sm:flex"
        >
          <span className="flex items-center gap-2">
            <SearchIcon />
            Search components
          </span>
          <Kbd>⌘K</Kbd>
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="sm:hidden"
          onClick={onOpenCommand}
          aria-label="Open command palette"
        >
          <SearchIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {isDark ? <Moon weight="light" /> : <Sun weight="light" />}
        </Button>
      </div>
    </header>
  )
}

function Gallery() {
  const [selected, setSelected] = useState("overview")
  const [commandOpen, setCommandOpen] = useState(false)

  const flat = useMemo(
    () =>
      NAV_GROUPS.flatMap((group) =>
        group.items.map((item) => ({ ...item, group: group.label }))
      ),
    []
  )
  const current = flat.find((item) => item.id === selected) ?? flat[0]

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [selected])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div
      id="main"
      className="relative min-h-svh bg-background text-foreground font-normal"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:shadow-[var(--shadow-modal)] focus:text-foreground"
      >
        Skip to content
      </a>
      <SidebarProvider defaultOpen>
        <NavSidebar
          groups={NAV_GROUPS}
          selectedId={selected}
          onNavigate={setSelected}
        />
        <SidebarInset>
          <BrowserHeader
            group={current.group}
            label={current.label}
            onOpenCommand={() => setCommandOpen(true)}
          />
          <main className="mx-auto w-full max-w-5xl px-5 pt-10 pb-24 sm:px-10 lg:px-14">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <SectionView
                  id={selected}
                  onOpenCommand={() => setCommandOpen(true)}
                />
                <Footer />
              </motion.div>
            </AnimatePresence>
          </main>
        </SidebarInset>
      </SidebarProvider>
      <TypeScaleToggle />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <Toaster />
    </div>
  )
}

export default Gallery
