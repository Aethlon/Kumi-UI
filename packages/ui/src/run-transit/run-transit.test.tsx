import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunTransit } from "./run-transit"
import Example from "./examples/run-transit"

describe("run-transit", () => {
  it("renders its canonical example with both routes", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="run-transit"]').length).toBe(2)
  })

  it("fills the route once on mount and exposes the progress to assistive tech", () => {
    const { container } = render(
      <RunTransit origin={{ label: "A" }} destination={{ label: "B" }} progress={0.62} eta={7} />,
    )
    const root = container.querySelector('[data-slot="run-transit"]') as HTMLElement
    expect(root.getAttribute("data-ready")).toBe("")
    expect(root.hasAttribute("data-arrived")).toBe(false)

    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("62")
    expect(bar.getAttribute("aria-valuetext")).toBe("62% complete")
    const fill = bar.querySelector("span") as HTMLElement
    expect(fill.style.width).toBe("62%")
  })

  it("flags a delayed route and marks arrival with tweened indicators", () => {
    const { container } = render(
      <RunTransit origin={{ label: "A" }} destination={{ label: "B" }} progress={1} eta={0} delayed />,
    )
    const root = container.querySelector('[data-slot="run-transit"]') as HTMLElement
    expect(root.getAttribute("data-delayed")).toBe("true")
    expect(root.getAttribute("data-arrived")).toBe("true")
    expect(screen.getByText("DELAYED").className).toContain("motion-safe:animate")
  })

  it("scrubs the example route without hitting the layout", () => {
    const { container } = render(<Example />)
    fireEvent.change(screen.getByRole("slider", { name: "Route progress" }), {
      target: { value: "80" },
    })
    expect(screen.getByText(/POSITION \/ 80%/)).toBeTruthy()
    const fills = container.querySelectorAll('[role="progressbar"] > span')
    expect((fills[0] as HTMLElement).style.width).toBe("80%")
  })
})
