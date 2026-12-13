import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { WorkerPool } from "./worker-pool"

/* Two plateaus at total (8): a run of 2 and a run of 3 = 5 full periods. */
const SERIES = [2, 4, 8, 8, 5, 8, 8, 8, 3, 1]

function mockRect(width = 200) {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: width,
    bottom: 80,
    width,
    height: 80,
    toJSON: () => {},
  } as DOMRect)
}

describe("WorkerPool", () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("renders the header, headline and derived caption", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    expect(screen.getByText("Workers busy")).toBeTruthy()
    expect(container.textContent).toContain("of 8")
    expect(container.textContent).toContain("3 / 8")
    expect(screen.getByText("Pool full in 5 periods")).toBeTruthy()
    expect(container.textContent).toContain("60m ago")
    expect(container.textContent).toContain("now")
  })

  it("derives the never-full caption when the series never hits total", () => {
    render(<WorkerPool busy={3} total={8} series={[1, 2, 3]} />)
    expect(screen.getByText("Pool never full in this range")).toBeTruthy()
  })

  it("honours an explicit fullPeriods override", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={[1, 2, 3]} fullPeriods={2} />)
    expect(screen.getByText("Pool full in 2 periods")).toBeTruthy()
    expect(container.querySelectorAll('[data-chart="plateau"]').length).toBe(0)
  })

  it("draws ceiling, area and stepped line paths", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    const ceiling = container.querySelector('[data-chart="ceiling"]')
    expect(ceiling).toBeTruthy()
    expect(ceiling?.getAttribute("stroke-dasharray")).toBe("3 3")
    const area = container.querySelector('[data-chart="area"]')
    expect(area).toBeTruthy()
    expect(area?.getAttribute("d")).toContain("Z")
    const line = container.querySelector('[data-chart="line"]')
    expect(line).toBeTruthy()
    expect(line?.getAttribute("d")?.startsWith("M")).toBe(true)
    expect(line?.getAttribute("stroke")).toBe("var(--foreground)")
    expect(container.querySelectorAll("path").length).toBeGreaterThanOrEqual(4)
  })

  it("overdraws plateau runs at total in rose with square markers", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    const plateaus = container.querySelectorAll('[data-chart="plateau"]')
    expect(plateaus.length).toBe(2)
    expect(plateaus[0].getAttribute("stroke")).toBe("var(--rx-rose)")
    expect(container.querySelectorAll("[data-plateau-marker]").length).toBe(4)
  })

  it("exposes the chart as an image with a summary aria-label", () => {
    render(<WorkerPool busy={3} total={8} series={SERIES} />)
    const plot = screen.getByRole("img", {
      name: "Workers busy: 3 of 8 busy, pool full in 5 periods, 10 periods over 60m",
    })
    expect(plot).toBeTruthy()
  })

  it("shows a crosshair tooltip on hover at the hovered period", () => {
    mockRect(200)
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    const chart = container.querySelector('[data-slot="worker-pool-chart"]') as HTMLElement
    fireEvent.mouseMove(chart, { clientX: 0 })
    expect(screen.getByText("2 of 8 busy · 60m ago")).toBeTruthy()
    fireEvent.mouseMove(chart, { clientX: 200 })
    expect(screen.getByText("1 of 8 busy · 0m ago")).toBeTruthy()
  })

  it("scrubs with the keyboard: Home, arrows and focus", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    const chart = container.querySelector('[data-slot="worker-pool-chart"]') as HTMLElement
    fireEvent.keyDown(chart, { key: "Home" })
    expect(screen.getByText("2 of 8 busy · 60m ago")).toBeTruthy()
    fireEvent.keyDown(chart, { key: "ArrowRight" })
    expect(screen.getByText("4 of 8 busy · 53m ago")).toBeTruthy()
    fireEvent.keyDown(chart, { key: "End" })
    expect(screen.getByText("1 of 8 busy · 0m ago")).toBeTruthy()
    fireEvent.blur(chart)
    fireEvent.focus(chart)
    expect(screen.getByText("1 of 8 busy · 0m ago")).toBeTruthy()
  })

  it("clamps busy to total and applies formatValue", () => {
    const { container } = render(
      <WorkerPool busy={99} total={8} series={[8, 8]} formatValue={(n) => `#${n}`} />,
    )
    expect(container.textContent).toContain("#8 / #8")
    expect(screen.getByText("Pool full in 2 periods")).toBeTruthy()
  })

  it("renders nothing when series is empty", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={[]} />)
    expect(container.querySelector('[data-slot="worker-pool"]')).toBeNull()
    expect(container.textContent).toBe("")
  })

  it("exposes data-slots for composition", () => {
    const { container } = render(<WorkerPool busy={3} total={8} series={SERIES} />)
    expect(container.querySelector('[data-slot="worker-pool"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="worker-pool-chart"]')).toBeTruthy()
  })
})
