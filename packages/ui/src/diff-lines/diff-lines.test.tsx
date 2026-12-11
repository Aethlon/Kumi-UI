import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DiffLines } from "./diff-lines"
import type { DiffLine } from "./diff-lines.types"

const LINES: DiffLine[] = [
  { kind: "hunk", text: "@@ -1,2 +1,3 @@" },
  { kind: "ctx", text: "const a = 1", oldNo: 1, newNo: 1 },
  { kind: "del", text: "const b = 2", oldNo: 2, newNo: null },
  { kind: "add", text: "const b = 3", oldNo: null, newNo: 2 },
]

describe("DiffLines", () => {
  it("renders toned rows with gutter numbers and signs", () => {
    const { container } = render(<DiffLines lines={LINES} />)
    expect(container.querySelector('[data-slot="diff-lines"]')).toBeTruthy()
    expect(screen.getByText("const b = 3")).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="del"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="hunk"]')).toBeTruthy()
    expect(screen.getByText("+")).toBeTruthy()
  })

  it("reports row clicks with the line and index", () => {
    const onRowClick = vi.fn()
    render(<DiffLines lines={LINES} onRowClick={onRowClick} />)
    fireEvent.click(screen.getByText("const b = 3"))
    expect(onRowClick).toHaveBeenCalledWith(LINES[3], 3)
  })

  it("marks the selected row", () => {
    const { container } = render(<DiffLines lines={LINES} selectedIndex={2} />)
    expect(container.querySelector('[data-selected="true"]')).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<DiffLines lines={[]} />)
    expect(screen.getByText("No lines.")).toBeTruthy()
  })

  it("activates rows from the keyboard and exposes focus state", () => {
    const onRowClick = vi.fn()
    render(<DiffLines lines={LINES} onRowClick={onRowClick} selectedIndex={3} />)
    const row = screen.getByText("const b = 3").closest('[role="button"]')
    expect(row).toBeTruthy()
    expect(row?.getAttribute("aria-current")).toBe("true")
    expect(row?.className).toContain("focus-visible:ring-3")
    expect(row?.className).toContain("min-h-11")
    expect(screen.getByText(/selected:/)).toBeTruthy()
    fireEvent.keyDown(row as Element, { key: "Enter" })
    expect(onRowClick).toHaveBeenCalledWith(LINES[3], 3)
  })
})
