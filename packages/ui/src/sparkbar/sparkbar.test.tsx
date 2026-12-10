import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Sparkbar } from "./sparkbar"

describe("Sparkbar", () => {
  it("renders one bar per value with a peak readout", () => {
    const { container } = render(<Sparkbar data={[3, 7, 5, 9]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    expect(container.querySelectorAll("[data-bar]").length).toBe(4)
    expect(screen.getByText("Peak 9")).toBeTruthy()
  })

  it("shows the hovered or focused bar in the readout", () => {
    const { container } = render(<Sparkbar data={[3, 7, 5, 9]} labels={["Mon", "Tue", "Wed", "Thu"]} />)
    const bar = container.querySelector('[data-bar="2"]')
    expect(bar).toBeTruthy()
    fireEvent.mouseEnter(bar as Element)
    expect(screen.getByText("Wed: 5")).toBeTruthy()
    fireEvent.focus(bar as Element)
    expect(screen.getByText("Wed: 5")).toBeTruthy()
  })

  it("renders an empty state with no data", () => {
    render(<Sparkbar data={[]} />)
    expect(screen.getByText("No data.")).toBeTruthy()
  })
})
