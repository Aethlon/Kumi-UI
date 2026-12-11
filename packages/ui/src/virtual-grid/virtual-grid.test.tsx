import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { VirtualGrid } from "./virtual-grid"
import Example from "./examples/virtual-grid"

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

  it("exposes the rendered window and a tweened progress fill", () => {
    const { container } = render(<VirtualGrid columns={COLUMNS} rows={ROWS} />)
    const root = container.querySelector('[data-slot="virtual-grid"]')
    expect(root?.getAttribute("data-total")).toBe("200")
    expect(root?.getAttribute("data-start")).toBe("0")
    const progress = container.querySelector('[data-slot="virtual-grid-progress"]')
    expect(progress).toBeTruthy()
    expect(progress?.className).toContain("transition-[width]")
    expect(progress?.className).toContain("duration-300")
    expect(progress?.className).toContain("bg-brand")
    const firstRow = container.querySelector("[data-row-index='0']")
    expect(firstRow).toBeTruthy()
    fireEvent.scroll(screen.getByRole("region"), { target: { scrollTop: 37 * 50 } })
    expect(root?.getAttribute("data-start")).not.toBe("0")
  })

  it("autoplay loop scrolls the window and hands over on press", () => {
    vi.useFakeTimers()
    const originalMatchMedia = window.matchMedia
    // jsdom's stub reports reduced-motion; opt out here so the loop can run.
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const root = container.querySelector("[data-autoplay]")
      expect(root).toBeTruthy()
      expect(container.querySelector('[data-slot="virtual-grid"]')?.getAttribute("data-start")).toBe("0")
      vi.advanceTimersByTime(2600)
      const viewport = container.querySelector<HTMLElement>('[data-slot="virtual-grid-viewport"]')
      expect(viewport?.scrollTop).toBeGreaterThan(0)
      fireEvent.pointerDown(screen.getByRole("region"))
      expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = originalMatchMedia
      vi.useRealTimers()
    }
  })

  it("renders the empty state", () => {
    const { container } = render(<VirtualGrid columns={COLUMNS} rows={[]} />)
    expect(screen.getByText("No rows.")).toBeTruthy()
    expect(container.querySelector('[data-slot="virtual-grid"]')).toBeTruthy()
  })
})
