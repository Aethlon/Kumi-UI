/* Generated smoke test plus meter coverage (state assertions only). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Gauge } from "./gauge"
import Example from "./examples/gauge"

const Story = () => <Example />

describe("gauge", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
    expect(["on", "static"]).toContain(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay"))
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("exposes meter values with a printed percent readout", () => {
    render(<Gauge value={72} label="Uptime" />)
    const meter = screen.getByRole("meter", { name: "Uptime" })
    expect(meter.getAttribute("aria-valuenow")).toBe("72")
    expect(meter.getAttribute("aria-valuetext")).toBe("72%")
    expect(meter.getAttribute("data-mounted")).toBe("true")
    expect(screen.getByText("72%")).toBeTruthy()
  })

  it("clamps out-of-range values", () => {
    render(<Gauge value={140} label="Load" />)
    expect(screen.getByRole("meter", { name: "Load" })).toHaveAttribute("aria-valuenow", "100")
    expect(screen.getByText("100%")).toBeTruthy()
  })

  it("example hands over permanently on interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("72")
    fireEvent.pointerDown(screen.getByText("Uptime"))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
