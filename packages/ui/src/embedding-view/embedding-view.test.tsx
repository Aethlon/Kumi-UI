import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EmbeddingView } from "./embedding-view"

const POINTS = [
  { id: "p1", label: "Password reset flow", x: -0.62, y: 0.44, cluster: "Support", tone: "sky" as const },
  { id: "p2", label: "Invoice reconciliation", x: 0.52, y: 0.48, cluster: "Billing", tone: "emerald" as const },
  { id: "p3", label: "Roadmap requests", x: 0.08, y: -0.42, cluster: "Product", tone: "violet" as const },
]

afterEach(cleanup)

describe("EmbeddingView", () => {
  it("plots points and shows coordinates on hover", () => {
    const { container } = render(<EmbeddingView points={POINTS} />)
    expect(container.querySelector('[data-slot="embedding-view"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="embedding-point"]')).toHaveLength(3)
    expect(screen.getByText("3 points")).toBeTruthy()
    const point = container.querySelector('[data-point-id="p1"]')
    expect(point).toBeTruthy()
    fireEvent.mouseEnter(point as Element)
    const readout = container.querySelector('[data-slot="embedding-readout"]')
    expect(readout?.textContent).toContain("Password reset flow")
    expect(readout?.textContent).toContain("x −0.62")
    expect(readout?.textContent).toContain("Support")
  })

  it("selects a point on click and keeps it after mouse leave", () => {
    const onSelectPoint = vi.fn()
    const { container } = render(
      <EmbeddingView points={POINTS} onSelectPoint={onSelectPoint} />,
    )
    const point = container.querySelector('[data-point-id="p2"]') as Element
    fireEvent.click(point)
    expect(onSelectPoint).toHaveBeenCalledWith(POINTS[1])
    fireEvent.mouseLeave(point)
    const readout = container.querySelector('[data-slot="embedding-readout"]')
    expect(readout?.textContent).toContain("Invoice reconciliation")
  })

  it("selects a point from the keyboard and exposes a generous hit area", () => {
    const onSelectPoint = vi.fn()
    const { container } = render(
      <EmbeddingView points={POINTS} onSelectPoint={onSelectPoint} />,
    )
    const point = container.querySelector('[data-point-id="p3"]') as Element
    expect(point.getAttribute("r")).toBe("5.5")
    fireEvent.keyDown(point, { key: "Enter" })
    expect(onSelectPoint).toHaveBeenCalledWith(POINTS[2])
  })

  it("renders an axis hint when no point is active", () => {
    render(<EmbeddingView points={POINTS} />)
    expect(screen.getByText(/Tap, focus or select a point/)).toBeTruthy()
  })
})

describe("EmbeddingView example", () => {
  it("inspects a point via keyboard focus", async () => {
    const { default: Example } = await import("./examples/embedding-view")
    const { container } = render(<Example />)
    const point = container.querySelector('[data-point-id="p5"]') as Element
    fireEvent.focusIn(point)
    expect(
      container.querySelector('[data-slot="embedding-readout"]')?.textContent,
    ).toContain("Invoice reconciliation")
  })
})
