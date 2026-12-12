import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StatusMatrix } from "./status-matrix"
import type { StatusMatrixRow } from "./status-matrix.types"

const ROWS: StatusMatrixRow[] = [
  {
    id: "api",
    name: "API",
    uptime: "99.9%",
    cells: ["ok", "ok", "degraded", "down", "nodata"],
  },
  {
    id: "auth",
    name: "Auth",
    uptime: "99.95%",
    cells: ["ok", "ok", "ok", "ok", "ok"],
  },
  {
    id: "worker",
    name: "Worker",
    uptime: "98.2%",
    cells: ["ok", "degraded", "ok", "down", "ok"],
  },
]

describe("StatusMatrix", () => {
  it("renders service names, uptime, title and period range", () => {
    render(<StatusMatrix rows={ROWS} title="Service status" />)
    expect(screen.getByText("Service status")).toBeTruthy()
    expect(screen.getByText("API")).toBeTruthy()
    expect(screen.getByText("Auth")).toBeTruthy()
    expect(screen.getByText("Worker")).toBeTruthy()
    expect(screen.getByText("99.9%")).toBeTruthy()
    expect(screen.getByText("99.95%")).toBeTruthy()
    expect(screen.getByText("98.2%")).toBeTruthy()
    expect(screen.getByText("Last 5 periods")).toBeTruthy()
  })

  it("renders the cell count per row with per-cell titles", () => {
    const { container } = render(<StatusMatrix rows={ROWS} />)
    for (const id of ["api", "auth", "worker"]) {
      const row = container.querySelector(`[data-slot-row="${id}"]`)
      expect(row?.querySelectorAll("[data-state]").length).toBe(5)
    }
    const downCell = container.querySelector('[data-slot-row="api"] [data-state="down"]')
    expect(downCell?.getAttribute("title")).toBe("API · period 4 · down")
  })

  it("tones cells by state", () => {
    const { container } = render(<StatusMatrix rows={ROWS} />)
    const down = container.querySelector('[data-state="down"]')
    expect(down?.className).toContain("bg-rx-rose")
    expect(container.querySelector('[data-state="degraded"]')?.className).toContain("bg-rx-amber")
    expect(container.querySelector('[data-state="ok"]')?.className).toContain("bg-rx-emerald/80")
    expect(container.querySelector('[data-state="nodata"]')?.className).toContain("bg-foreground/10")
  })

  it("renders legend labels and hides them when showLegend is false", () => {
    render(<StatusMatrix rows={ROWS} />)
    expect(screen.getByText("Operational")).toBeTruthy()
    expect(screen.getByText("Degraded")).toBeTruthy()
    expect(screen.getByText("Outage")).toBeTruthy()
    expect(screen.getByText("No data")).toBeTruthy()
  })

  it("omits the legend when showLegend is false", () => {
    render(<StatusMatrix rows={ROWS} showLegend={false} />)
    expect(screen.queryByText("Operational")).toBeNull()
    expect(screen.queryByText("Outage")).toBeNull()
  })

  it("summarises the matrix for assistive technology", () => {
    const { container } = render(<StatusMatrix rows={ROWS} title="Service status" />)
    const matrix = screen.getByRole("img", { name: /API 99\.9% uptime/ })
    expect(matrix).toBeTruthy()
    expect(container.querySelector("ul.sr-only")?.textContent).toContain("Auth: 99.95% uptime")
  })

  it("renders an empty state when rows is empty", () => {
    const { container } = render(<StatusMatrix rows={[]} title="Service status" />)
    expect(screen.getByText("No services to show")).toBeTruthy()
    expect(screen.getByText("Service status")).toBeTruthy()
    expect(container.querySelector('[data-slot="status-matrix"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-state]").length).toBe(0)
    expect(container.querySelectorAll("[data-slot-row]").length).toBe(0)
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<StatusMatrix rows={ROWS} />)
    expect(container.querySelector('[data-slot="status-matrix"]')).toBeTruthy()
  })
})
