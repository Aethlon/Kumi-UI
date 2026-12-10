import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { StreamingTable } from "./streaming-table"
import { streamingTableVariants } from "./streaming-table.variants"
import Example from "./examples/streaming-table"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
  { key: "score", label: "Score", align: "right" as const },
]

afterEach(() => {
  vi.useRealTimers()
})

describe("StreamingTable", () => {
  it("renders headers and controlled rows", () => {
    render(
      <StreamingTable
        columns={COLUMNS}
        rows={[
          { name: "Alpha", status: "Done", score: 12 },
          { name: "Beta", status: "Running", score: 7 },
        ]}
      />
    )
    expect(screen.getByRole("columnheader", { name: "Name" })).toBeTruthy()
    expect(screen.getByText("Alpha")).toBeTruthy()
    expect(screen.getByText("Beta")).toBeTruthy()
    expect(screen.getAllByRole("row").length).toBe(3)
  })

  it("appends a streamed row with a trailing caret", () => {
    const { rerender, container } = render(
      <StreamingTable columns={COLUMNS} rows={[{ name: "Alpha", status: "Done", score: 12 }]} streaming />
    )
    expect(container.querySelector('[data-slot="streaming-cursor"]')).toBeTruthy()
    rerender(
      <StreamingTable
        columns={COLUMNS}
        rows={[
          { name: "Alpha", status: "Done", score: 12 },
          { name: "Gamma", status: "Running", score: 3 },
        ]}
        streaming
      />
    )
    expect(screen.getByText("Gamma")).toBeTruthy()
    expect(container.querySelectorAll("[data-row]").length).toBe(2)
  })

  it("shows the empty label when there are no rows", () => {
    render(<StreamingTable columns={COLUMNS} rows={[]} emptyLabel="Waiting for rows" />)
    expect(screen.getByText("Waiting for rows")).toBeTruthy()
  })

  it("variant classes use the /35 hairline token", () => {
    expect(streamingTableVariants({ size: "sm" })).toContain("border-border/35")
    expect(streamingTableVariants({ size: "sm" })).not.toContain("font-bold")
  })

  it("example streams rows on a timer and via its button", () => {
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const before = container.querySelectorAll("[data-row]").length
    act(() => {
      vi.advanceTimersByTime(1800)
    })
    expect(container.querySelectorAll("[data-row]").length).toBeGreaterThan(before)
    fireEvent.click(screen.getByRole("button", { name: "Add a row" }))
    expect(screen.getByText(/rows/)).toBeTruthy()
  })
})
