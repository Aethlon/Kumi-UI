import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolArgumentsView } from "./tool-arguments-view"
import { ToolArgumentsViewExample } from "./examples/tool-arguments-view"

describe("ToolArgumentsView", () => {
  it("renders argument rows in dotmatrix type", () => {
    const { container } = render(<ToolArgumentsView args={{ relay: "RELAY-0420", limit: 250 }} />)
    expect(screen.getByText("relay")).toBeTruthy()
    expect(screen.getByText("RELAY-0420")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-arguments-view"]')).toBeTruthy()
  })

  it("collapses rows past maxRows and expands on demand", () => {
    render(<ToolArgumentsView args={{ a: "1", b: "2", c: "3", d: "4", e: "5" }} maxRows={2} />)
    expect(screen.queryByText("e")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: /Show 3 more arguments/ }))
    expect(screen.getByText("e")).toBeTruthy()
  })

  it("shows the empty label for no arguments", () => {
    render(<ToolArgumentsViewExample />)
    expect(screen.getByText("No arguments recorded.")).toBeTruthy()
  })
})
