import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CanvasBoard, CanvasBoardNode } from "./canvas-board"
import Example from "./examples/canvas-board"

describe("CanvasBoard", () => {
  it("renders the example board with three nodes", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="canvas-board"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: /Relay A/ })).toBeTruthy()
    expect(screen.getByText("SELECTED / NONE")).toBeTruthy()
  })

  it("selects a node on click and updates the readout", () => {
    render(<Example />)
    const node = screen.getByRole("button", { name: /Relay B/ })
    expect(node.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(node)
    expect(node.getAttribute("aria-pressed")).toBe("true")
    expect(node.getAttribute("data-selected")).toBe("true")
    expect(screen.getByText("SELECTED / RELAY-B")).toBeTruthy()
  })

  it("toggles the dot grid from the example control", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Dot grid" }))
    expect(screen.getByText("GRID / OFF")).toBeTruthy()
  })

  it("omits the dot background when dotted is false", () => {
    const { container } = render(<CanvasBoard dotted={false} />)
    const surface = container.querySelector(
      '[data-slot="canvas-board-surface"]',
    ) as HTMLElement
    expect(surface.style.backgroundImage).toBe("")
  })

  it("positions a node with percentage offsets", () => {
    render(
      <CanvasBoard>
        <CanvasBoardNode nodeId="N1" label="Node" x={25} y={40} />
      </CanvasBoard>,
    )
    const node = screen.getByRole("button", { name: "Node" }) as HTMLElement
    expect(node.style.left).toBe("25%")
    expect(node.style.top).toBe("40%")
  })
})
