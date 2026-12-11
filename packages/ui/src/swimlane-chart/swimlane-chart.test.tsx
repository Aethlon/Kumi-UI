import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SwimlaneChart } from "./swimlane-chart"
import type { SwimlaneBlock, SwimlaneDef } from "./swimlane-chart.types"
import Example from "./examples/swimlane-chart"

const LANES: SwimlaneDef[] = [
  { id: "design", label: "Design" },
  { id: "build", label: "Build" },
]

const BLOCKS: SwimlaneBlock[] = [
  { id: "wf", laneId: "design", label: "Wireframes", start: 0, end: 20, status: "complete", progress: 100 },
  { id: "api", laneId: "build", label: "API layer", start: 25, end: 70, status: "active", progress: 40 },
]

afterEach(cleanup)

describe("SwimlaneChart", () => {
  it("renders a named block button per block", () => {
    render(<SwimlaneChart label="Release plan" lanes={LANES} blocks={BLOCKS} />)
    expect(
      screen.getByRole("button", { name: "Wireframes, Design, 0% to 20%, complete, 100% complete" }),
    ).toBeTruthy()
    expect(screen.getByText("2 blocks / 2 lanes")).toBeTruthy()
  })

  it("selects a block on click and reports it with its lane", () => {
    const onSelect = vi.fn()
    render(<SwimlaneChart label="Release plan" lanes={LANES} blocks={BLOCKS} onSelect={onSelect} />)
    fireEvent.click(
      screen.getByRole("button", { name: /API layer, Build, 25% to 70%, active/ }),
    )
    expect(onSelect).toHaveBeenCalledWith(BLOCKS[1], LANES[1])
    expect(screen.getByText("25% - 70%")).toBeTruthy()
    expect(screen.getAllByText("API layer").length).toBeGreaterThan(0)
  })

  it("ignores blocks whose lane does not exist", () => {
    render(
      <SwimlaneChart
        label="Release plan"
        lanes={LANES}
        blocks={[...BLOCKS, { id: "ghost", laneId: "missing", label: "Ghost", start: 10, end: 20 }]}
      />,
    )
    expect(screen.queryByRole("button", { name: /Ghost/ })).toBeNull()
    expect(screen.getByText("2 blocks / 2 lanes")).toBeTruthy()
  })

  it("opens the detail region on selection and sizes blocks for touch", () => {
    const { container } = render(<SwimlaneChart label="Release plan" lanes={LANES} blocks={BLOCKS} />)
    const block = screen.getByRole("button", { name: /API layer, Build/ })
    expect(block.className).toContain("h-11")
    expect(block.className).toContain("active:scale-[0.98]")
    expect(container.querySelector('[data-slot="swimlane-chart-detail"]')?.getAttribute("data-open")).toBeNull()
    fireEvent.click(block)
    expect(container.querySelector('[data-slot="swimlane-chart-detail"]')?.getAttribute("data-open")).toBe("true")
    expect(block.getAttribute("aria-pressed")).toBe("true")
  })

  it("renders an empty state", () => {
    render(<SwimlaneChart label="Release plan" lanes={LANES} blocks={[]} />)
    expect(screen.getByText("No scheduled blocks yet.")).toBeTruthy()
  })

  it("renders its interactive example and filters lanes", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: /Wireframes, Design/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "QA" }))
    expect(screen.queryByRole("button", { name: /Wireframes, Design/ })).toBeNull()
    expect(screen.getByRole("button", { name: /Usability test, QA/ })).toBeTruthy()
  })
})
