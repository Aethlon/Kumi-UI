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
