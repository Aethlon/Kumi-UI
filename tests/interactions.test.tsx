import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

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
import { SearchInput } from "@/components/ui/search-input"
import { Chip } from "@/components/ui/chip"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Combobox } from "@/components/ui/combobox"
import { NumberInput } from "@/components/ui/number-input"
import { RatingInput } from "@/components/ui/rating-input"
import { TagInput } from "@/components/ui/tag-input"
import { TreeView } from "@/components/ui/tree-view"
import { DataTable } from "@/components/ui/data-table"
import { StreamingText } from "@/components/ui/streaming-text"
import { CodeBlock } from "@/components/ui/code-block"
import { LogViewer } from "@/components/ui/log-viewer"
import { ApprovalCard } from "@/components/ui/approval-card"
import { ToolCall } from "@/components/ui/tool-call"
import { SendButton } from "@/components/ui/send-button"
import { PromptComposer } from "@/components/ui/prompt-composer"
import { MarkdownRenderer } from "@/components/ui/markdown-renderer"
import { ImageViewer } from "@/components/ui/image-viewer"
import { BackToTop } from "@kumi/ui/back-to-top"
import { AgentInbox } from "@kumi/ui/agent-inbox"
import { RegexTester } from "@kumi/ui/regex-tester"
import { ApprovalGates } from "@kumi/ui/approval-gates"
import { DecisionInbox } from "@kumi/ui/decision-inbox"
import { AgentPlan } from "@kumi/ui/agent-plan"
import { ConflictRadar } from "@kumi/ui/conflict-radar"
import { OtpInput } from "@kumi/ui/otp-input"
import { ToolCallsNetwork } from "@kumi/ui/tool-calls-network"
import { HandoffSwimlanes } from "@kumi/ui/handoff-swimlanes"
import { QualityGate } from "@kumi/ui/quality-gate"
import { AgentFindings } from "@kumi/ui/agent-findings"
import { SourceMap } from "@kumi/ui/source-map"
import { AgentIssueStack } from "@kumi/ui/agent-issue-stack"
import { CitedAnswer } from "@kumi/ui/cited-answer"
import { LatticeLoader } from "@kumi/ui/lattice-loader"
import { Carousel } from "@kumi/ui/carousel"

describe("form controls", () => {
  it("Input accepts typed text", () => {
    render(<Input aria-label="Name" placeholder="Name" />)
    const input = screen.getByLabelText("Name")
    fireEvent.change(input, { target: { value: "Ada" } })
    expect(input).toHaveValue("Ada")
  })

  it("Textarea accepts typed text", () => {
    render(<Textarea aria-label="Bio" placeholder="Bio" />)
    const area = screen.getByLabelText("Bio")
    fireEvent.change(area, { target: { value: "Hello there" } })
    expect(area).toHaveValue("Hello there")
  })

  it("Checkbox click flips aria-checked on and off", () => {
    const onChange = vi.fn()
    render(<Checkbox aria-label="Accept" onCheckedChange={onChange} />)
    const box = screen.getByRole("checkbox", { name: "Accept" })
    expect(box).toHaveAttribute("aria-checked", "false")
    fireEvent.click(box)
    expect(box).toHaveAttribute("aria-checked", "true")
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
    fireEvent.click(box)
    expect(box).toHaveAttribute("aria-checked", "false")
  })

  it("Switch click flips aria-checked and fires onCheckedChange", () => {
    const onChange = vi.fn()
    render(<Switch aria-label="Enabled" onCheckedChange={onChange} />)
    const sw = screen.getByRole("switch", { name: "Enabled" })
    fireEvent.click(sw)
    expect(sw).toHaveAttribute("aria-checked", "true")
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it("RadioGroup click selects the clicked radio", () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup aria-label="Plan" onValueChange={onValueChange}>
        <RadioGroupItem value="free" aria-label="Free" />
        <RadioGroupItem value="pro" aria-label="Pro" />
      </RadioGroup>,
    )
    fireEvent.click(screen.getByRole("radio", { name: "Pro" }))
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute("aria-checked", "true")
    expect(screen.getByRole("radio", { name: "Free" })).toHaveAttribute("aria-checked", "false")
    expect(onValueChange).toHaveBeenCalledWith("pro", expect.anything())
  })

  it("NumberInput Increase/Decrease step the value", () => {
    const { container } = render(<NumberInput defaultValue={5} aria-label="Seats" />)
    // Target the visible text field; Base UI mirrors the value into a hidden
    // native input, which would make display-value queries ambiguous.
    const field = container.querySelector<HTMLInputElement>(
      'input[aria-roledescription="Number field"]',
    )
    expect(field).not.toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Increase" }))
    expect(field).toHaveValue("6")
    fireEvent.click(screen.getByRole("button", { name: "Decrease" }))
    expect(field).toHaveValue("5")
  })

  it("RatingInput clicking a star updates the readout and fires callback", () => {
    const onValueChange = vi.fn()
    render(<RatingInput defaultValue={0} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "4 of 5" }))
    expect(onValueChange).toHaveBeenCalledWith(4)
    expect(screen.getByText("4/5")).toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "4 of 5" })).toHaveAttribute("aria-checked", "true")
  })

  it("TagInput pressing Enter commits a new tag", () => {
    const onTagsChange = vi.fn()
    render(<TagInput defaultTags={[]} onTagsChange={onTagsChange} />)
    const input = screen.getByLabelText("New tag")
    fireEvent.change(input, { target: { value: "urgent" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(screen.getByText("urgent")).toBeInTheDocument()
    expect(onTagsChange).toHaveBeenCalledWith(["urgent"])
    expect(input).toHaveValue("")
  })

  it("TagInput removing a chip drops the tag", () => {
    const onTagsChange = vi.fn()
    render(<TagInput defaultTags={["alpha", "beta"]} onTagsChange={onTagsChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove alpha" }))
    expect(screen.queryByText("alpha")).not.toBeInTheDocument()
    expect(onTagsChange).toHaveBeenCalledWith(["beta"])
  })
})

describe("overlay and disclosure interactions", () => {
  it("Select opens on trigger click and chooses an option", async () => {
    const onValueChange = vi.fn()
    render(
      <Select onValueChange={onValueChange}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="pear">Pear</SelectItem>
        </SelectContent>
      </Select>,
    )
    fireEvent.click(screen.getByRole("combobox", { name: "Fruit" }))
    const option = await screen.findByRole("option", { name: "Apple" })
    fireEvent.click(option)
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("apple", expect.anything()))
  })

  it("Combobox trigger opens the item list", async () => {
    render(<Combobox items={["Alpha", "Beta"]} placeholder="Pick a team" />)
    fireEvent.click(screen.getByRole("button", { name: "Open list" }))
    expect(await screen.findByText("Alpha")).toBeInTheDocument()
    expect(await screen.findByText("Beta")).toBeInTheDocument()
  })

  it("Tabs click switches to the second panel", async () => {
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
    fireEvent.click(screen.getByRole("tab", { name: "Two" }))
    await waitFor(() =>
      expect(screen.getByText("Second panel")).toBeVisible(),
    )
    expect(screen.getByRole("tab", { name: "Two" })).toHaveAttribute("aria-selected", "true")
  })

  it("Accordion click expands its content", async () => {
    render(
      <Accordion>
        <AccordionItem value="a">
          <AccordionTrigger>Details</AccordionTrigger>
          <AccordionContent>Hidden detail text</AccordionContent>
        </AccordionItem>
      </Accordion>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Details/ }))
    await waitFor(() => expect(screen.getByText("Hidden detail text")).toBeVisible())
  })

  it("Dialog trigger opens dialog content in a portal with a named close button", async () => {
    render(
      <Dialog>
        <DialogTrigger render={<Button>Open settings</Button>} />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>Change things here.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open settings" }))
    const dialog = await screen.findByRole("dialog")
    expect(dialog).toHaveTextContent("Settings")
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument()
  })

  it("ImageViewer opens a dialog whose image carries its alt text", async () => {
    render(<ImageViewer src="/cat.png" alt="A tabby cat" caption="Cat photo" triggerLabel="View cat" />)
    fireEvent.click(screen.getByRole("button", { name: "View cat" }))
    const img = await screen.findByAltText("A tabby cat")
    expect(img).toHaveAttribute("src", "/cat.png")
  })
})

describe("composite interactions", () => {
  it("SearchInput clear button appears after typing and clears the value", () => {
    const onValueChange = vi.fn()
    render(<SearchInput placeholder="Search…" onValueChange={onValueChange} />)
    const input = screen.getByPlaceholderText("Search…")
    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument()
    fireEvent.change(input, { target: { value: "hello" } })
    const clear = screen.getByRole("button", { name: "Clear search" })
    fireEvent.click(clear)
    expect(onValueChange).toHaveBeenLastCalledWith("")
    expect(input).toHaveValue("")
  })

  it("Chip remove button fires onRemove", () => {
    const onRemove = vi.fn()
    render(
      <Chip onRemove={onRemove} removeLabel="Remove design">
        Design
      </Chip>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Remove design" }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it("SegmentedControl click fires onValueChange and presses the option", () => {
    const onValueChange = vi.fn()
    render(
      <SegmentedControl
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
        ]}
        defaultValue="day"
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Week" }))
    expect(onValueChange).toHaveBeenCalledWith("week")
    expect(screen.getByRole("button", { name: "Week" })).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByRole("button", { name: "Day" })).toHaveAttribute("aria-pressed", "false")
  })

  it("TreeView clicking a parent expands its children", () => {
    render(
      <TreeView
        nodes={[{ id: "src", label: "src", children: [{ id: "app", label: "app.tsx" }] }]}
      />,
    )
    const parent = screen.getByRole("treeitem", { name: /src/ })
    expect(screen.queryByText("app.tsx")).not.toBeInTheDocument()
    fireEvent.click(parent)
    expect(screen.getByText("app.tsx")).toBeInTheDocument()
    expect(parent).toHaveAttribute("aria-expanded", "true")
  })

  it("DataTable filter reduces visible rows", () => {
    render(
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
        ]}
        rows={[
          { name: "Alice", role: "Engineer" },
          { name: "Bob", role: "Designer" },
          { name: "Alicia", role: "Manager" },
        ]}
      />,
    )
    expect(screen.getByText("Alice")).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText("Filter rows…"), {
      target: { value: "ali" },
    })
    expect(screen.getByText("Alice")).toBeInTheDocument()
    expect(screen.getByText("Alicia")).toBeInTheDocument()
    expect(screen.queryByText("Bob")).not.toBeInTheDocument()
    expect(screen.queryByText("Designer")).not.toBeInTheDocument()
  })

  it("StreamingText completes under reduced motion and fires onComplete", async () => {
    const onComplete = vi.fn()
    const { container } = render(
      <StreamingText text="Hello streamed world" onComplete={onComplete} />,
    )
    await waitFor(() =>
      expect(container.querySelector('[data-slot="streaming-text"]')).toHaveAttribute(
        "data-complete",
        "true",
      ),
    )
    expect(container.querySelector('[data-slot="streaming-text"]')).toHaveTextContent(
      "Hello streamed world",
    )
    expect(onComplete).toHaveBeenCalled()
  })

  it("CodeBlock copy button writes to the clipboard and flips its label", async () => {
    render(<CodeBlock code="const a = 1" filename="a.ts" language="ts" />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument(),
    )
    const writeText = navigator.clipboard.writeText as unknown as { mock: { calls: unknown[][] } }
    expect(writeText.mock.calls[0]?.[0]).toBe("const a = 1")
  })

  it("LogViewer level filter narrows the visible lines", () => {
    render(
      <LogViewer
        lines={[
          { time: "09:00:01", level: "info", text: "Started" },
          { time: "09:00:02", level: "error", text: "Boom" },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getByText("Boom")).toBeInTheDocument()
    expect(screen.queryByText("Started")).not.toBeInTheDocument()
  })

  it("ApprovalCard approve collapses to the resolved line and fires onApprove", async () => {
    const onApprove = vi.fn()
    render(<ApprovalCard title="Deploy prod" onApprove={onApprove} />)
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(onApprove).toHaveBeenCalledTimes(1)
    // The pending view animates out before the resolved line mounts.
    expect(await screen.findByText("Approved · Deploy prod")).toBeInTheDocument()
    expect(screen.queryByRole("button", { name: "Approve" })).not.toBeInTheDocument()
  })

  it("ApprovalCard deny collapses to the resolved line and fires onDeny", async () => {
    const onDeny = vi.fn()
    render(<ApprovalCard title="Drop database" onDeny={onDeny} />)
    fireEvent.click(screen.getByRole("button", { name: "Deny" }))
    expect(onDeny).toHaveBeenCalledTimes(1)
    expect(await screen.findByText("Denied · Drop database")).toBeInTheDocument()
  })

  it("ToolCall expand reveals arguments and result", async () => {
    render(
      <ToolCall
        name="search_docs"
        status="complete"
        args='{"query":"vitest"}'
        result="3 results found"
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: /search_docs/ }))
    await waitFor(() => expect(screen.getByText('{"query":"vitest"}')).toBeVisible())
    expect(screen.getByText("3 results found")).toBeInTheDocument()
  })

  it("SendButton stop state exposes its name and fires onStop", () => {
    const onStop = vi.fn()
    const onSend = vi.fn()
    render(<SendButton state="stop" onStop={onStop} onSend={onSend} />)
    const btn = screen.getByRole("button", { name: "Stop generating" })
    fireEvent.click(btn)
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(onSend).not.toHaveBeenCalled()
  })

  it("SendButton send state fires onSend", () => {
    const onSend = vi.fn()
    render(<SendButton state="send" onSend={onSend} />)
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSend).toHaveBeenCalledTimes(1)
  })

  it("PromptComposer typing then Enter submits the trimmed prompt", () => {
    const onSubmit = vi.fn()
    render(<PromptComposer onSubmit={onSubmit} />)
    const box = screen.getByLabelText("Prompt")
    fireEvent.change(box, { target: { value: "  Summarize this repo  " } })
    fireEvent.keyDown(box, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("Summarize this repo")
    expect(box).toHaveValue("")
  })

  it("PromptComposer send button submits the prompt", () => {
    const onSubmit = vi.fn()
    render(<PromptComposer onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Ship it" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("Ship it")
  })

  it("MarkdownRenderer renders lists, links, and fenced code", () => {
    render(
      <MarkdownRenderer
        content={
          "## Details\n\n- first item\n- second item\n\nSee [the docs](https://example.com/docs).\n\n```ts\nconst x = 1\n```"
        }
      />,
    )
    expect(screen.getByText("first item")).toBeInTheDocument()
    expect(screen.getByText("second item")).toBeInTheDocument()
    const link = screen.getByRole("link", { name: "the docs" })
    expect(link).toHaveAttribute("href", "https://example.com/docs")
    expect(screen.getByText("const x = 1")).toBeInTheDocument()
  })
})

describe("regression & affectUI parity interactions", () => {
  it("SearchInput Escape clears text and keeps focus on the input", () => {
    const onValueChange = vi.fn()
    render(<SearchInput defaultValue="relay" aria-label="Search" onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Search")
    input.focus()
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onValueChange).toHaveBeenCalledWith("")
    expect(input).toHaveValue("")
    expect(document.activeElement).toBe(input)
  })

  it("BackToTop responds to custom target scroll container", () => {
    const ref = { current: null as HTMLDivElement | null }
    const { container } = render(
      <div>
        <div
          ref={(el) => {
            if (!el) return
            el.scrollTo = vi.fn()
            ref.current = el
          }}
          data-testid="scroller"
        />
        <BackToTop target={ref} threshold={40} />
      </div>,
    )
    const scroller = screen.getByTestId("scroller")
    const btn = container.querySelector('[data-slot="back-to-top"]') as HTMLButtonElement
    expect(btn).toBeTruthy()
    expect(btn).toHaveAttribute("aria-hidden", "true")
    Object.defineProperty(scroller, "scrollTop", { value: 120, configurable: true })
    fireEvent.scroll(scroller)
    expect(btn).toHaveAttribute("aria-hidden", "false")
    fireEvent.click(btn)
    expect(scroller.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" })
  })

  it("AgentInbox expands full detail, approves, filters, and undoes", () => {
    const onDecide = vi.fn()
    render(
      <AgentInbox
        onDecide={onDecide}
        items={[
          { id: "1", title: "Deploy relay", detail: "Full un-truncated rollout details", kind: "approval", agent: "Atlas" },
          { id: "2", title: "Pick region", detail: "eu-west or us-east", kind: "question", agent: "Scout" },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Approval: Deploy relay" }))
    expect(screen.getByText("Full un-truncated rollout details")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Approve" }))
    expect(onDecide).toHaveBeenCalledWith("1", true)
    expect(screen.getByText(/Approved/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(screen.getByText("2 PENDING")).toBeInTheDocument()
  })

  it("RegexTester toggles flags cleanly and highlights matches", () => {
    render(<RegexTester defaultPattern="ping" defaultText="PING and ping" defaultFlags="g" />)
    expect(screen.getByText(/1 MATCH/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Case insensitive (i)" }))
    expect(screen.getByText(/2 MATCHES/)).toBeInTheDocument()
  })

  it("ApprovalGates supports inline modification before advancing", () => {
    const onResolve = vi.fn()
    render(
      <ApprovalGates
        onResolve={onResolve}
        gates={[
          { id: "g1", tool: "pg.migrate", action: "Index spans", args: '{"timeout": 500}' },
          { id: "g2", tool: "deploy", action: "Canary shift", args: '{"pct": 10}' },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Modify" }))
    fireEvent.change(screen.getByLabelText("Edit arguments"), {
      target: { value: '{"timeout": 1000}' },
    })
    fireEvent.click(screen.getByRole("button", { name: "Save & OK" }))
    expect(onResolve).toHaveBeenCalledWith("g1", "edited", '{"timeout": 1000}')
    expect(screen.getByText("Canary shift")).toBeInTheDocument()
  })

  it("DecisionInbox records selection and supports undo", () => {
    render(
      <DecisionInbox
        items={[{ id: "d1", prompt: "Deploy canary?", optionA: "Hold", optionB: "Ship" }]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Ship" }))
    expect(screen.getByText("0 OPEN")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(screen.getByText("1 OPEN")).toBeInTheDocument()
  })

  it("AgentPlan allows adding steps cleanly", () => {
    render(<AgentPlan steps={[{ id: "1", title: "Scan repo", status: "done" }]} />)
    fireEvent.change(screen.getByLabelText("Add plan step"), { target: { value: "Verify build" } })
    fireEvent.click(screen.getByRole("button", { name: "Add" }))
    expect(screen.getByText("Verify build")).toBeInTheDocument()
  })

  it("ConflictRadar enables Merge after resolving every conflict", () => {
    const onMerge = vi.fn()
    render(
      <ConflictRadar
        onMerge={onMerge}
        conflicts={[
          {
            file: "retry.ts",
            choices: [
              { agent: "Patcher", summary: "Cap backoff" },
              { agent: "Perf", summary: "Token bucket" },
            ],
          },
        ]}
      />,
    )
    const mergeBtn = screen.getByRole("button", { name: "Merge" })
    expect(mergeBtn).toBeDisabled()
    fireEvent.click(screen.getByRole("button", { name: /Patcher/ }))
    expect(mergeBtn).not.toBeDisabled()
    fireEvent.click(mergeBtn)
    expect(onMerge).toHaveBeenCalledWith({ "retry.ts": "Patcher" })
  })

  it("OtpInput completes on multi-digit paste", () => {
    const onComplete = vi.fn()
    render(<OtpInput length={4} onComplete={onComplete} />)
    const first = screen.getByLabelText("Digit 1")
    fireEvent.paste(first, { clipboardData: { getData: () => "4921" } })
    expect(onComplete).toHaveBeenCalledWith("4921")
    expect(screen.getByText("Code verified")).toBeInTheDocument()
  })

  it("ToolCallsNetwork filters errors and switches inspector payload tabs", () => {
    render(
      <ToolCallsNetwork
        calls={[
          {
            id: "c1",
            name: "llm.plan",
            kind: "llm",
            startMs: 0,
            durationMs: 240,
            status: "200",
            request: '{"step":"plan"}',
            response: '{"ok":true}',
          },
          {
            id: "c2",
            name: "db.migrate",
            kind: "tool",
            startMs: 250,
            durationMs: 420,
            status: "500",
            request: '{"sql":"ALTER"}',
            response: '{"err":"lock timeout"}',
            retries: 2,
          },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("tab", { name: "Errors 1" }))
    expect(screen.queryByText("llm.plan")).not.toBeInTheDocument()
    expect(screen.getByText("db.migrate")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("tab", { name: "response" }))
    expect(screen.getByText('{"err":"lock timeout"}')).toBeInTheDocument()
  })

  it("HandoffSwimlanes approves an interactive diamond gate", () => {
    const onApprove = vi.fn()
    render(
      <HandoffSwimlanes
        lanes={["Planner", "Operator"]}
        steps={[
          { id: "s1", lane: "Planner", label: "Draft", col: 0, nextIds: ["g1"] },
          { id: "g1", lane: "Operator", label: "Prod gate", kind: "approval", col: 1 },
        ]}
        onApprove={onApprove}
      />,
    )
    const gate = screen.getByRole("button", { name: "Approve gate: Prod gate" })
    expect(gate).toHaveAttribute("aria-pressed", "false")
    fireEvent.click(gate)
    expect(gate).toHaveAttribute("aria-pressed", "true")
    expect(onApprove).toHaveBeenCalledWith("g1")
  })

  it("QualityGate triggers rerun handler and displays status summary", () => {
    const onRerun = vi.fn()
    render(
      <QualityGate
        onRerun={onRerun}
        checks={[
          { label: "Typecheck", status: "pass" },
          { label: "Lint", status: "fail", detail: "1 ERR" },
        ]}
      />,
    )
    expect(screen.getByText("1 Failed")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Re-run checks" }))
    expect(onRerun).toHaveBeenCalledTimes(1)
  })

  it("AgentFindings filters critical findings and dismisses entries", async () => {
    render(
      <AgentFindings
        agents={[{ agent: "Scout", progress: 1, status: "complete" }]}
        findings={[
          { id: "f1", agent: "Scout", severity: "crit", text: "Retry loop uncapped", time: "08:41" },
          { id: "f2", agent: "Scout", severity: "info", text: "Tests queued", time: "08:42" },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("tab", { name: "crit" }))
    expect(screen.getByText("Retry loop uncapped")).toBeInTheDocument()
    expect(screen.queryByText("Tests queued")).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss finding f1" }))
    // Dismissal stages an exit animation (unmount happens on animationend).
    const row = screen.getByText("Retry loop uncapped").closest("li")
    expect(row).toHaveAttribute("data-state", "exiting")
    fireEvent.animationEnd(row!)
    expect(await screen.findByText("No findings match this filter.")).toBeInTheDocument()
  })

  it("SourceMap switches active field and updates source snippet highlight", () => {
    render(
      <SourceMap
        documentBody="Invoice INV-88 issued on 2026-12-09 for $420."
        fields={[
          { id: "inv", label: "Invoice", value: "INV-88", snippet: "INV-88" },
          { id: "amt", label: "Amount", value: "$420", snippet: "$420" },
        ]}
      />,
    )
    expect(screen.getByText("INV-88", { selector: "mark" })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: /Amount/ }))
    expect(screen.getByText("$420", { selector: "mark" })).toBeInTheDocument()
  })

  it("AgentIssueStack dismisses and restores issue cards", () => {
    render(
      <AgentIssueStack
        issues={[
          { id: "i1", title: "Fix retry storm", kind: "bug", priority: "P0", agent: "Patcher" },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Fix retry storm" }))
    expect(screen.getByText("Issue stack clear")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Restore" }))
    expect(screen.getByText("Fix retry storm")).toBeInTheDocument()
  })

  it("CitedAnswer highlights only the cited sentence when hovering a source", () => {
    const { container } = render(
      <CitedAnswer
        text="Heartbeats arrive every 30 seconds[1]. Retries back off five times[2]."
        sources={[
          { title: "Relay handbook", host: "docs.kumi.example", snippet: "30s beat" },
          { title: "Retry guide", host: "docs.kumi.example", snippet: "5 retries" },
        ]}
      />,
    )

    const sources = container.querySelectorAll('[data-slot="cited-answer-source"]')
    expect(sources).toHaveLength(2)

    fireEvent.mouseEnter(sources[0]!)
    const firstSentence = screen.getByText(/Heartbeats arrive every 30 seconds/)
    const secondSentence = screen.getByText(/Retries back off five times/)
    expect(firstSentence).toHaveAttribute("data-highlighted", "true")
    expect(secondSentence).not.toHaveAttribute("data-highlighted", "true")

    fireEvent.mouseLeave(sources[0]!)
    expect(firstSentence).not.toHaveAttribute("data-highlighted", "true")
  })

  it("LatticeLoader renders exact dot counts for 3x3, 4x4, and 5x5 grids", () => {
    const { rerender, container } = render(<LatticeLoader grid={3} label="Three" />)
    expect(container.querySelectorAll('[data-slot="lattice-loader"] [aria-hidden] > span')).toHaveLength(9)

    rerender(<LatticeLoader grid={4} label="Four" />)
    expect(container.querySelectorAll('[data-slot="lattice-loader"] [aria-hidden] > span')).toHaveLength(16)

    rerender(<LatticeLoader grid={5} label="Five" />)
    expect(container.querySelectorAll('[data-slot="lattice-loader"] [aria-hidden] > span')).toHaveLength(25)
  })

  it("Carousel displays minimal slide index and advances cleanly", () => {
    render(
      <Carousel
        autoplayMs={0}
        slides={[<div key="1">Slide A</div>, <div key="2">Slide B</div>]}
      />,
    )
    expect(screen.getByText("01 / 02")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    expect(screen.getByText("02 / 02")).toBeInTheDocument()
  })
})
