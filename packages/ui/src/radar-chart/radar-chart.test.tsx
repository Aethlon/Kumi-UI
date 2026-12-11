import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RadarChart } from "./radar-chart"
import Example from "./examples/radar-chart"

const DATA = [
  { label: "Speed", value: 80 },
  { label: "Quality", value: 65 },
  { label: "Cost", value: 45 },
  { label: "Support", value: 90 },
  { label: "Docs", value: 55 },
]

describe("RadarChart", () => {
  it("renders one vertex point per axis with the data polygon", () => {
    const { container } = render(<RadarChart data={DATA} title="Agent profile" max={100} />)
    expect(container.querySelector('[data-slot="radar-chart"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(DATA.length)
    expect(container.querySelectorAll("polygon").length).toBeGreaterThan(4)
    expect(screen.getByRole("img", { name: /Agent profile radar chart/ })).toBeTruthy()
    expect(screen.getByText("Speed: 80")).toBeTruthy()
  })

  it("highlights a vertex on hover and on focus", () => {
    const { container } = render(<RadarChart data={DATA} title="Agent profile" max={100} />)
    const points = container.querySelectorAll("[data-point]")
    fireEvent.mouseOver(points[3])
    expect(container.querySelector('[data-slot="radar-chart"]')?.getAttribute("data-highlighted-index")).toBe("3")
    expect(screen.getByText(/Support · 90 \/ 100/)).toBeTruthy()
    fireEvent.mouseLeave(points[3])
    fireEvent.focus(points[0])
    expect(container.querySelector('[data-slot="radar-chart"]')?.getAttribute("data-highlighted-index")).toBe("0")
  })

  it("gives legend buttons a 44px target and a pressed highlight state", () => {
    const { container } = render(<RadarChart data={DATA} title="Agent profile" max={100} />)
    const legend = container.querySelector('[aria-label="Radar chart legend"]') as HTMLElement
    const buttons = legend.querySelectorAll("button")
    expect(buttons[1]?.className).toContain("min-h-11")
    fireEvent.click(buttons[1])
    expect(buttons[1]?.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-slot="radar-chart"]')?.getAttribute("data-highlighted-index")).toBe("1")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("Speed: 80")).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders an empty state without points", () => {
    const { container } = render(<RadarChart data={[]} />)
    expect(screen.getByText("No data to chart yet.")).toBeTruthy()
    expect(container.querySelectorAll("[data-point]").length).toBe(0)
  })
})
