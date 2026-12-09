import "@testing-library/jest-dom/vitest"
import { fireEvent, render, screen } from "@testing-library/react"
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
})
