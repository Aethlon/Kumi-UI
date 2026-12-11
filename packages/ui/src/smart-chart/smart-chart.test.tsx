import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartChart } from "./smart-chart"
import Example from "./examples/smart-chart"

const DATA = [
  { label: "Mon", value: 10 },
  { label: "Fri", value: 40 },
  { label: "Sun", value: 20 },
]

describe("SmartChart", () => {
  it("renders its canonical example with the insight callout", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="smart-chart"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="smart-chart-bar"]')).toHaveLength(7)
    expect(screen.getByText(/Friday is the peak day/)).toBeTruthy()
    expect(screen.getByText("79%")).toBeTruthy()
  })

  it("activates the maximum bar by default", () => {
    render(<SmartChart title="Visits" unit=" visits" data={DATA} />)
    expect(screen.getByText("Fri · 40 visits")).toBeTruthy()
    expect(
      screen.getByRole("button", { name: "Fri: 40 visits" }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("selects bars by click and reports through onBarSelect", () => {
    const onBarSelect = vi.fn()
    render(<SmartChart title="Visits" unit=" visits" data={DATA} onBarSelect={onBarSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Mon: 10 visits" }))
    expect(onBarSelect).toHaveBeenCalledWith({ label: "Mon", value: 10 }, 0)
    expect(screen.getByText("Mon · 10 visits")).toBeTruthy()
  })

  it("selects bars with the keyboard", () => {
    const onBarSelect = vi.fn()
    render(<SmartChart title="Visits" data={DATA} onBarSelect={onBarSelect} />)
    fireEvent.keyDown(screen.getByRole("button", { name: /Sun/ }), { key: "Enter" })
    expect(onBarSelect).toHaveBeenCalledWith({ label: "Sun", value: 20 }, 2)
  })

  it("grows bars on mount and carries a visible focus treatment", () => {
    const { container } = render(<SmartChart title="Visits" data={DATA} />)
    expect(
      container.querySelector('[data-slot="smart-chart"]')?.getAttribute("data-mounted"),
    ).toBe("true")
    const bar = screen.getByRole("button", { name: "Fri: 40" })
    expect(bar.getAttribute("class")).toContain("focus-visible:outline-2")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Mon: 1,240 visits" }))
    expect(screen.getByText(/Mon · 1,240 visits/)).toBeTruthy()
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("shows an empty state without data", () => {
    render(<SmartChart title="Visits" data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
  })
})
