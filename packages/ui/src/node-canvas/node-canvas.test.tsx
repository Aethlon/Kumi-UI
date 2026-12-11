import "@testing-library/jest-dom/vitest"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NodeCanvas } from "./node-canvas"

const SAMPLE_NODES = [
  { id: "trg", kind: "trigger" as const, title: "Webhook ingest", x: 32, y: 64, status: "done" as const },
  { id: "llm", kind: "llm" as const, title: "Planner agent", x: 320, y: 64, status: "idle" as const },
]

const SAMPLE_EDGES = [
  { id: "e1", source: "trg", target: "llm", sourcePort: "out", targetPort: "in" },
]

describe("NodeCanvas", () => {
  it("renders nodes, inspector, and executes workflow waves", () => {
    const onExecute = vi.fn()
    render(
      <NodeCanvas
        defaultNodes={SAMPLE_NODES}
        defaultEdges={SAMPLE_EDGES}
        showInspector
        onExecute={onExecute}
      />,
    )
    expect(screen.getByRole("button", { name: "Webhook ingest (Trigger)" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Planner agent (Model)" })).toBeInTheDocument()

    fireEvent.click(screen.getByRole("button", { name: "Execute" }))
    expect(onExecute).toHaveBeenCalledTimes(1)
  })

  it("exposes a data-slot, adds nodes, and wires ports cleanly", () => {
    const onEdgesChange = vi.fn()
    const { container } = render(
      <NodeCanvas
        defaultNodes={SAMPLE_NODES}
        defaultEdges={SAMPLE_EDGES}
        showInspector
        onEdgesChange={onEdgesChange}
      />,
    )
    expect(container.querySelector('[data-slot="node-canvas"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Add node/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Tool/ }))
    expect(screen.getByRole("button", { name: "New Tool (Tool)" })).toBeInTheDocument()
    expect(screen.getAllByText("New Tool").length).toBeGreaterThanOrEqual(2)

    // Wire from Webhook ingest output port to New Tool input port
    fireEvent.click(screen.getByRole("button", { name: "Connect from Webhook ingest Out" }))
    fireEvent.click(screen.getByRole("button", { name: "Connect to New Tool In" }))
    expect(onEdgesChange).toHaveBeenLastCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ source: "trg", target: expect.stringMatching(/^n-/) }),
      ]),
    )
  })

  it("stages floating controls: menu exit finishes before unmount", async () => {
    render(<NodeCanvas defaultNodes={SAMPLE_NODES} defaultEdges={SAMPLE_EDGES} showInspector />)

    fireEvent.click(screen.getByRole("button", { name: /Add node/ }))
    const menu = screen.getByRole("menu", { name: "Add node kind" })
    expect(menu.className).toContain("s02-menu-in")
    expect(screen.getByRole("menuitem", { name: /Tool/ }).className).toContain("max-sm:min-h-11")

    fireEvent.click(screen.getByRole("menuitem", { name: /Tool/ }))
    const closing = screen.getByRole("menu", { name: "Add node kind" })
    expect(closing.getAttribute("data-closed")).toBe("")
    expect(closing.className).toContain("s02-menu-out")
    await waitFor(() => expect(screen.queryByRole("menu", { name: "Add node kind" })).toBeNull())

    // The inspector is docked via `showInspector`; the header has no hide/show toggle.
    expect(screen.queryByRole("button", { name: "Hide inspector" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Show inspector" })).toBeNull()
    expect(document.querySelector('[aria-label="Node inspector"]')).toBeTruthy()
  })

  it("renders no inspector by default or when showInspector is false, even after selecting a node", () => {
    const inspectorNodes = [
      { id: "sp-in", kind: "trigger" as const, title: "Alert webhook", x: 32, y: 64, status: "done" as const, durationMs: 11, tokens: 940 },
      { id: "sp-llm", kind: "llm" as const, title: "Planner agent", x: 320, y: 64, status: "idle" as const },
    ]
    const { container, rerender } = render(
      <NodeCanvas defaultNodes={inspectorNodes} defaultEdges={SAMPLE_EDGES} />,
    )
    expect(document.querySelector('[aria-label="Node inspector"]')).toBeNull()
    expect(screen.queryByText("Latency")).toBeNull()
    expect(screen.queryByText("Tokens")).toBeNull()
    expect(container.innerHTML).not.toContain("272px")

    // Selecting a node must not resurrect the inspector.
    fireEvent.click(screen.getByRole("button", { name: "Planner agent (Model)" }))
    expect(screen.getByRole("button", { name: "Planner agent (Model)" }).getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[aria-label="Node inspector"]')).toBeNull()

    rerender(
      <NodeCanvas defaultNodes={inspectorNodes} defaultEdges={SAMPLE_EDGES} showInspector={false} />,
    )
    expect(document.querySelector('[aria-label="Node inspector"]')).toBeNull()
    expect(screen.queryByText("Latency")).toBeNull()
  })

  it("renders the docked inspector only when showInspector is true", () => {
    const inspectorNodes = [
      { id: "sp-in", kind: "trigger" as const, title: "Alert webhook", x: 32, y: 64, status: "done" as const, durationMs: 11, tokens: 940 },
      { id: "sp-llm", kind: "llm" as const, title: "Planner agent", x: 320, y: 64, status: "idle" as const },
    ]
    render(
      <NodeCanvas defaultNodes={inspectorNodes} defaultEdges={SAMPLE_EDGES} showInspector />,
    )
    const aside = document.querySelector('[aria-label="Node inspector"]')
    expect(aside).toBeTruthy()
    const inspector = within(aside as HTMLElement)
    expect(inspector.getByText("Latency")).toBeInTheDocument()
    expect(inspector.getByText("11ms")).toBeInTheDocument()
    expect(inspector.getByText("Tokens")).toBeInTheDocument()
    expect(inspector.getByText("940")).toBeInTheDocument()
  })

  it("unmounts the inspector after its staged exit when showInspector turns false", async () => {
    const { rerender } = render(
      <NodeCanvas defaultNodes={SAMPLE_NODES} defaultEdges={SAMPLE_EDGES} showInspector />,
    )
    expect(document.querySelector('[aria-label="Node inspector"]')).toBeTruthy()

    rerender(<NodeCanvas defaultNodes={SAMPLE_NODES} defaultEdges={SAMPLE_EDGES} />)
    const closing = document.querySelector('[aria-label="Node inspector"]')
    expect(closing?.getAttribute("data-closed")).toBe("")
    expect(closing?.className).toContain("s02-pop-out")
    await waitFor(() => expect(document.querySelector('[aria-label="Node inspector"]')).toBeNull())

    rerender(<NodeCanvas defaultNodes={SAMPLE_NODES} defaultEdges={SAMPLE_EDGES} showInspector />)
    expect(document.querySelector('[aria-label="Node inspector"]')?.className).toContain("s02-pop-in")
  })

  it("animates the graph once on mount and keeps ports touch-sized", () => {
    const { container } = render(
      <NodeCanvas defaultNodes={SAMPLE_NODES} defaultEdges={SAMPLE_EDGES} />,
    )
    const world = container.querySelector(".s02-list-in.contents")
    expect(world?.children.length).toBe(SAMPLE_NODES.length)
    const port = screen.getByRole("button", { name: "Connect from Webhook ingest Out" })
    expect(port.className).toContain("before:-inset-4")
    expect(port.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector(".s02-menu-in")).toBeTruthy()
  })
})
