import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StreamingTable } from "./streaming-table"
import { streamingTableVariants } from "./streaming-table.variants"
import Example from "./examples/streaming-table"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
  { key: "score", label: "Score", align: "right" as const },
]

const ENTER = "animate-[s02-item-in_240ms_var(--ease-snappy)_both]"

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

  it("staggers appended rows without replaying existing ones", () => {
    const { container, rerender } = render(
      <StreamingTable columns={COLUMNS} rows={[{ name: "Alpha", status: "Done", score: 12 }]} streaming />
    )
    const first = container.querySelector("[data-row]")
    expect(first?.className).toContain(ENTER)
    rerender(
      <StreamingTable
        columns={COLUMNS}
        rows={[
          { name: "Alpha", status: "Done", score: 12 },
          { name: "Beta", status: "Running", score: 7 },
        ]}
        streaming
      />
    )
    const rows = container.querySelectorAll("[data-row]")
    expect(rows.length).toBe(2)
    expect(rows[0]).toBe(first)
    expect(rows[1]?.className).toContain(ENTER)
    expect(rows[1]?.className).toContain("motion-reduce:animate-none")
  })

  it("marks the newest streaming row and announces only while streaming", () => {
    const { container, rerender } = render(
      <StreamingTable columns={COLUMNS} rows={[{ name: "Alpha", status: "Done", score: 12 }]} streaming />
    )
    const root = container.querySelector('[data-slot="streaming-table"]')
    expect(root?.getAttribute("aria-live")).toBe("polite")
    expect(container.querySelector("[data-latest]")).toBeTruthy()
    expect(container.querySelector("[data-slot='streaming-table-dot']")?.className).toContain("s02-breathe")
    rerender(<StreamingTable columns={COLUMNS} rows={[{ name: "Alpha", status: "Done", score: 12 }]} />)
    expect(root?.getAttribute("aria-live")).toBeNull()
    expect(container.querySelector("[data-latest]")).toBeNull()
  })

  it("shows the empty label when there are no rows", () => {
    render(<StreamingTable columns={COLUMNS} rows={[]} emptyLabel="Waiting for rows" />)
    expect(screen.getByText("Waiting for rows")).toBeTruthy()
  })

  it("variant classes use the /35 hairline token", () => {
    expect(streamingTableVariants({ size: "sm" })).toContain("border-border/35")
    expect(streamingTableVariants({ size: "sm" })).not.toContain("font-bold")
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })

  it("example appends a row from its button", () => {
    const { container } = render(<Example />)
    const before = container.querySelectorAll("[data-row]").length
    fireEvent.click(screen.getByRole("button", { name: "Add a row" }))
    expect(container.querySelectorAll("[data-row]").length).toBe(before + 1)
    expect(screen.getByText(/rows/)).toBeTruthy()
  })
})
