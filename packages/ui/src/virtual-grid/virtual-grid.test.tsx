import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { VirtualGrid } from "./virtual-grid"

const COLUMNS = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status", align: "right" as const },
]
const ROWS = Array.from({ length: 200 }, (_, i) => ({
  id: `r${i + 1}`,
  values: { name: `Row ${i + 1}`, status: "Online" },
}))

describe("VirtualGrid", () => {
  it("renders only a window of rows plus a range status", () => {
    render(<VirtualGrid columns={COLUMNS} rows={ROWS} />)
    expect(screen.getByText("Row 1")).toBeTruthy()
    expect(screen.queryByText("Row 200")).toBeNull()
    expect(screen.getByText(/of 200 rows/)).toBeTruthy()
  })

  it("scroll-slices to later rows on scroll", () => {
    render(<VirtualGrid columns={COLUMNS} rows={ROWS} />)
    const viewport = screen.getByRole("region")
    fireEvent.scroll(viewport, { target: { scrollTop: 37 * 100 } })
    expect(screen.getByText("Row 101")).toBeTruthy()
    expect(screen.queryByText("Row 1")).toBeNull()
  })

  it("renders the empty state", () => {
    const { container } = render(<VirtualGrid columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="virtual-grid"]')).toBeTruthy()
  })
})
