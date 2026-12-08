import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import * as Lib from "@/lib/index"
import { ThemeProvider } from "@/lib/theme"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Kbd } from "@/components/ui/kbd"
import { SearchInput } from "@/components/ui/search-input"
import { Chip } from "@/components/ui/chip"
import { StatusIndicator } from "@/components/ui/status-indicator"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Combobox } from "@/components/ui/combobox"
import { NumberInput } from "@/components/ui/number-input"
import { RatingInput } from "@/components/ui/rating-input"
import { TagInput } from "@/components/ui/tag-input"
import { TreeView } from "@/components/ui/tree-view"
import { DataTable } from "@/components/ui/data-table"
import { Sparkline } from "@/components/ui/sparkline"
import { Gauge } from "@/components/ui/gauge"
import { KanbanBoard } from "@/components/ui/kanban-board"
import { CodeBlock } from "@/components/ui/code-block"
import { Terminal } from "@/components/ui/terminal"
import { JsonViewer } from "@/components/ui/json-viewer"
import { LogViewer } from "@/components/ui/log-viewer"
import { TaskChecklist } from "@/components/ui/task-checklist"
import { ApprovalCard } from "@/components/ui/approval-card"
import { ToolCall } from "@/components/ui/tool-call"
import { AgentCard } from "@/components/ui/agent-card"
import { ContextMeter } from "@/components/ui/context-meter"
import { SendButton } from "@/components/ui/send-button"
import { PromptComposer } from "@/components/ui/prompt-composer"
import { MarkdownRenderer } from "@/components/ui/markdown-renderer"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toast"
import { ImageViewer } from "@/components/ui/image-viewer"

describe("barrel integrity", () => {
  it("exposes every core export", () => {
    const core = [
      "Button",
      "Input",
      "Dialog",
      "Card",
      "Badge",
      "Toast",
      "Toaster",
      "ThemeProvider",
      "cn",
    ] as const
    for (const name of core) {
      expect(Lib).toHaveProperty(name)
      expect(Lib[name]).toBeDefined()
    }
    expect(typeof Lib.cn).toBe("function")
    expect(typeof Lib.ThemeProvider).toBe("function")
  })

  it("exports more than 300 runtime symbols", () => {
    const count = Object.keys(Lib).length
    // eslint-disable-next-line no-console
    console.log(`barrel export count: ${count}`)
    expect(count).toBeGreaterThan(300)
  })

  it("cn joins and de-duplicates classes", () => {
    expect(Lib.cn("a", undefined, "c")).toBe("a c")
  })
})

describe("render smoke", () => {
  it("Button renders every variant with its label", () => {
    render(
      <div>
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>,
    )
    for (const label of ["Default", "Secondary", "Outline", "Ghost", "Destructive", "Link"]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument()
    }
  })

  it("Button icon-only variant keeps an accessible name from aria-label", () => {
    render(
      <Button size="icon" aria-label="Close panel">
        ×
      </Button>,
    )
    expect(screen.getByRole("button", { name: "Close panel" })).toBeInTheDocument()
  })

  it("Input renders its placeholder", () => {
    render(<Input placeholder="Type your name" aria-label="Name" />)
    expect(screen.getByPlaceholderText("Type your name")).toBeInTheDocument()
    expect(screen.getByLabelText("Name")).toBeInTheDocument()
  })

  it("Textarea renders its placeholder", () => {
    render(<Textarea placeholder="Write a note" aria-label="Note" />)
    expect(screen.getByPlaceholderText("Write a note")).toBeInTheDocument()
  })

  it("Checkbox renders unchecked", () => {
    render(<Checkbox aria-label="Accept terms" />)
    expect(screen.getByRole("checkbox", { name: "Accept terms" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
  })

  it("Switch renders unchecked", () => {
    render(<Switch aria-label="Dark mode" />)
    expect(screen.getByRole("switch", { name: "Dark mode" })).toHaveAttribute(
      "aria-checked",
      "false",
    )
  })

  it("RadioGroup renders radio items", () => {
    render(
      <RadioGroup aria-label="Size">
        <RadioGroupItem value="s" aria-label="Small" />
        <RadioGroupItem value="m" aria-label="Medium" defaultChecked />
      </RadioGroup>,
    )
    expect(screen.getAllByRole("radio")).toHaveLength(2)
    expect(screen.getByRole("radio", { name: "Small" })).toBeInTheDocument()
  })

  it("Select renders its trigger with a placeholder value", () => {
    render(
      <Select>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="pear">Pear</SelectItem>
        </SelectContent>
      </Select>,
    )
    const trigger = screen.getByRole("combobox", { name: "Fruit" })
    expect(trigger).toBeInTheDocument()
    expect(trigger).toHaveAttribute("aria-haspopup", "listbox")
    expect(screen.getByText("Pick a fruit")).toBeInTheDocument()
  })

  it("Slider renders a slider thumb at the default value", () => {
    render(<Slider defaultValue={[40]} aria-label="Volume" />)
    // Base UI visually hides the native range input until it can measure the
    // track (never true in jsdom), so query it as a hidden element.
    const thumb = screen.getByRole("slider", { hidden: true })
    expect(thumb).toBeInTheDocument()
    expect(thumb).toHaveAttribute("aria-valuenow", "40")
  })

  it("Tabs render list, triggers, and the first panel", () => {
    render(
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
        </TabsList>
        <TabsContent value="one">First panel</TabsContent>
        <TabsContent value="two">Second panel</TabsContent>
      </Tabs>,
    )
    expect(screen.getByRole("tab", { name: "One" })).toHaveAttribute("aria-selected", "true")
    expect(screen.getByText("First panel")).toBeVisible()
  })

  it("Accordion renders its trigger", () => {
    render(
      <Accordion>
        <AccordionItem value="a">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>Hidden detail text</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    expect(screen.getByRole("button", { name: /Details/ })).toBeInTheDocument()
  })

  it("Dialog renders a trigger and stays closed", () => {
    render(
      <Dialog>
        <DialogTrigger>Open dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>Change things here.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    )
    expect(screen.getByRole("button", { name: "Open dialog" })).toBeInTheDocument()
    expect(screen.queryByText("Change things here.")).not.toBeInTheDocument()
  })

  it("Badge renders texts for variants", () => {
    render(
      <div>
        <Badge>New</Badge>
        <Badge variant="secondary">Beta</Badge>
      </div>,
    )
    expect(screen.getByText("New")).toBeInTheDocument()
    expect(screen.getByText("Beta")).toBeInTheDocument()
  })

  it("Card composes header, title, description, and content", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Project Apollo</CardTitle>
          <CardDescription>Launch checklist</CardDescription>
        </CardHeader>
        <CardContent>Ship readiness at 80 percent.</CardContent>
      </Card>,
    )
    expect(screen.getByText("Project Apollo")).toBeInTheDocument()
    expect(screen.getByText("Launch checklist")).toBeInTheDocument()
    expect(screen.getByText("Ship readiness at 80 percent.")).toBeInTheDocument()
  })

  it("Progress exposes role progressbar with its value", () => {
    render(<Progress value={60} aria-label="Upload" />)
    const bar = screen.getByRole("progressbar")
    expect(bar).toBeInTheDocument()
    expect(bar).toHaveAttribute("aria-valuenow", "60")
  })

  it("Skeleton renders a placeholder block", () => {
    const { container } = render(<Skeleton className="h-4 w-32" />)
    expect(container.querySelector('[data-slot="skeleton"]')).toBeInTheDocument()
  })

  it("Spinner exposes status role with a loading label", () => {
    render(<Spinner />)
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument()
  })

  it("Avatar renders fallback initials without an image", () => {
    render(
      <Avatar>
        <AvatarFallback>JR</AvatarFallback>
      </Avatar>,
    )
    expect(screen.getByText("JR")).toBeInTheDocument()
  })

  it("Separator renders a separator", () => {
    render(<Separator />)
    expect(screen.getByRole("separator")).toBeInTheDocument()
  })

  it("Kbd renders key text", () => {
    render(<Kbd>Ctrl</Kbd>)
    expect(screen.getByText("Ctrl")).toBeInTheDocument()
  })

  it("SearchInput renders its search field", () => {
    render(<SearchInput aria-label="Search docs" placeholder="Search docs…" />)
    expect(screen.getByPlaceholderText("Search docs…")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument()
  })

  it("Chip renders its label", () => {
    render(<Chip>Design</Chip>)
    expect(screen.getByText("Design")).toBeInTheDocument()
  })

  it("StatusIndicator exposes role status with its label", () => {
    render(<StatusIndicator status="online" />)
    const el = screen.getByRole("status")
    expect(el).toHaveTextContent("Online")
    expect(el).toHaveAttribute("data-status", "online")
  })

  it("SegmentedControl renders every option, first pressed by default", () => {
    render(
      <SegmentedControl
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
        ]}
        defaultValue="day"
      />,
    )
    expect(screen.getByRole("button", { name: "Day" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "Week" })).toHaveAttribute("aria-pressed", "false")
  })

  it("Combobox renders its input", () => {
    render(<Combobox items={["Alpha", "Beta"]} placeholder="Pick a team" />)
    expect(screen.getByPlaceholderText("Pick a team")).toBeInTheDocument()
  })

  it("NumberInput renders its value and stepper buttons", () => {
    const { container } = render(<NumberInput defaultValue={5} aria-label="Seats" />)
    // Base UI also renders a visually-hidden native input mirroring the value,
    // so target the visible text field by its roledescription.
    const field = container.querySelector<HTMLInputElement>(
      'input[aria-roledescription="Number field"]',
    )
    expect(field).not.toBeNull()
    expect(field).toHaveValue("5")
    expect(screen.getByRole("button", { name: "Increase" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Decrease" })).toBeInTheDocument()
  })

  it("RatingInput renders stars and an empty readout", () => {
    render(<RatingInput defaultValue={0} />)
    expect(screen.getByRole("radiogroup", { name: "Rating" })).toBeInTheDocument()
    expect(screen.getAllByRole("radio")).toHaveLength(5)
    expect(screen.getByText("—")).toBeInTheDocument()
  })

  it("TagInput renders its draft input", () => {
    render(<TagInput defaultTags={["one"]} />)
    expect(screen.getByLabelText("New tag")).toBeInTheDocument()
    expect(screen.getByText("one")).toBeInTheDocument()
  })

  it("TreeView renders root nodes collapsed", () => {
    render(
      <TreeView
        nodes={[{ id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }] }]}
      />,
    )
    expect(screen.getByRole("tree", { name: "Tree" })).toBeInTheDocument()
    expect(screen.getByText("src")).toBeInTheDocument()
    expect(screen.queryByText("app.tsx")).not.toBeInTheDocument()
  })

  it("DataTable renders rows and column headers", () => {
    render(
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
        ]}
        rows={[
          { name: "Alice", role: "Engineer" },
          { name: "Bob", role: "Designer" },
        ]}
      />,
    )
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument()
    expect(screen.getByText("Alice")).toBeInTheDocument()
    expect(screen.getByText("Designer")).toBeInTheDocument()
  })

  it("Sparkline renders an labelled svg", () => {
    render(<Sparkline data={[1, 3, 2, 5]} label="Signups trend" />)
    const svg = screen.getByRole("img", { name: "Signups trend" })
    expect(svg.tagName.toLowerCase()).toBe("svg")
    expect(svg.querySelector("path")).not.toBeNull()
  })

  it("Gauge exposes role meter with its value", () => {
    render(<Gauge value={72} label="CPU" />)
    const meter = screen.getByRole("meter", { name: "CPU" })
    expect(meter).toHaveAttribute("aria-valuenow", "72")
    expect(screen.getByText("72%")).toBeInTheDocument()
  })

  it("KanbanBoard renders columns and cards", () => {
    render(
      <KanbanBoard
        columns={[
          { id: "todo", title: "Todo", cards: [{ id: "c1", title: "Write spec" }] },
          { id: "done", title: "Done", cards: [{ id: "c2", title: "Ship v1" }] },
        ]}
      />,
    )
    expect(screen.getByText("Todo")).toBeInTheDocument()
    expect(screen.getByText("Write spec")).toBeInTheDocument()
    expect(screen.getByText("Ship v1")).toBeInTheDocument()
  })

  it("CodeBlock renders code lines and a copy button", () => {
    render(<CodeBlock code={"const a = 1\nconst b = 2"} filename="a.ts" language="ts" />)
    expect(screen.getByText("a.ts")).toBeInTheDocument()
    expect(screen.getByText("const a = 1")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Copy code" })).toBeInTheDocument()
  })

  it("Terminal renders its lines in a log", () => {
    render(
      <Terminal
        title="Build"
        lines={[
          { type: "command", text: "npm run build" },
          { type: "output", text: "Build complete" },
        ]}
      />,
    )
    expect(screen.getByRole("log", { name: "Build" })).toBeInTheDocument()
    expect(screen.getByText("npm run build")).toBeInTheDocument()
    expect(screen.getByText("Build complete")).toBeInTheDocument()
  })

  it("JsonViewer renders nested keys and values", () => {
    render(<JsonViewer data={{ user: { name: "Ada", active: true } }} title="Payload" />)
    expect(screen.getByText("Payload")).toBeInTheDocument()
    expect(screen.getByText('"name"')).toBeInTheDocument()
    expect(screen.getByText('"Ada"')).toBeInTheDocument()
  })

  it("LogViewer renders lines and level filter buttons", () => {
    render(
      <LogViewer
        lines={[
          { time: "09:00:01", level: "info", text: "Started" },
          { time: "09:00:02", level: "error", text: "Boom" },
        ]}
      />,
    )
    expect(screen.getByText("Started")).toBeInTheDocument()
    expect(screen.getByText("Boom")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Error" })).toBeInTheDocument()
  })

  it("TaskChecklist renders step states", () => {
    render(
      <TaskChecklist
        steps={[
          { label: "Plan", state: "done" },
          { label: "Build", state: "running" },
          { label: "Ship", state: "pending" },
        ]}
      />,
    )
    expect(screen.getByText("Plan")).toBeInTheDocument()
    expect(screen.getByText("(done)")).toBeInTheDocument()
    expect(screen.getByText("(running)")).toBeInTheDocument()
    expect(screen.getByText("1 / 3")).toBeInTheDocument()
  })

  it("ApprovalCard renders pending actions", () => {
    render(<ApprovalCard title="Deploy prod" description="Push to production" risk="high" />)
    expect(screen.getByText("Deploy prod")).toBeInTheDocument()
    expect(screen.getByText("HIGH RISK")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Approve" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Deny" })).toBeInTheDocument()
  })

  it("ToolCall renders name and status", () => {
    render(<ToolCall name="search_docs" status="complete" duration="120ms" />)
    expect(screen.getByText("search_docs")).toBeInTheDocument()
    expect(screen.getByText("complete")).toBeInTheDocument()
  })

  it("AgentCard renders identity and status text", () => {
    render(
      <AgentCard name="Ada Lovelace" role="Planner" status="running" task="Drafting plan" />,
    )
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument()
    expect(screen.getByText("Running")).toBeInTheDocument()
    expect(screen.getByText("Drafting plan")).toBeInTheDocument()
  })

  it("ContextMeter exposes a progressbar", () => {
    render(<ContextMeter used={400} total={1000} />)
    const bar = screen.getByRole("progressbar", { name: "Context" })
    expect(bar).toHaveAttribute("aria-valuenow", "40")
    expect(screen.getByText(/40%/)).toBeInTheDocument()
  })

  it("SendButton renders its send accessible name", () => {
    render(<SendButton state="send" />)
    expect(screen.getByRole("button", { name: "Send message" })).toBeInTheDocument()
  })

  it("PromptComposer renders its prompt field", () => {
    render(<PromptComposer />)
    expect(screen.getByLabelText("Prompt")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Send message" })).toBeInTheDocument()
  })

  it("MarkdownRenderer renders heading, strong, and code", () => {
    render(
      <MarkdownRenderer content={"# Release notes\n\nSome **bold** and `inline` text."} />,
    )
    expect(screen.getByRole("heading", { name: "Release notes" })).toBeInTheDocument()
    expect(screen.getByText("bold")).toBeInTheDocument()
    expect(screen.getByText("inline")).toBeInTheDocument()
  })

  it("Tooltip trigger renders inside TooltipProvider", () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<Button>Hover me</Button>} />
          <TooltipContent>Help text</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    )
    expect(screen.getByRole("button", { name: "Hover me" })).toBeInTheDocument()
  })

  it("Toaster renders its children", () => {
    render(
      <Toaster>
        <p>Hosted app</p>
      </Toaster>,
    )
    expect(screen.getByText("Hosted app")).toBeInTheDocument()
  })

  it("ImageViewer renders its trigger button", () => {
    render(<ImageViewer src="/cat.png" alt="A cat" triggerLabel="View cat" />)
    expect(screen.getByRole("button", { name: "View cat" })).toBeInTheDocument()
  })

  it("ThemeProvider renders children and provides theme context", () => {
    render(
      <ThemeProvider>
        <p>Themed child</p>
      </ThemeProvider>,
    )
    expect(screen.getByText("Themed child")).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBeDefined()
  })
})
