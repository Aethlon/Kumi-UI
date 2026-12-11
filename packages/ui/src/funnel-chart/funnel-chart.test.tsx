/* Generated smoke test plus chart coverage (state assertions only). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { FunnelChart } from "./funnel-chart"
import Example from "./examples/funnel-chart"

const Story = () => <Example />

describe("funnel-chart", () => {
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

  it("summarises the funnel and grows bars to their final widths on mount", () => {
    const { container } = render(
      <FunnelChart
        stages={[
          { label: "Visits", value: 12000 },
          { label: "Paid", value: 640 },
        ]}
      />,
    )
    const figure = screen.getByRole("figure", { name: /Funnel chart\. 2 stages/ })
    expect(figure.getAttribute("data-mounted")).toBe("true")
    const bars = container.querySelectorAll('[data-slot="funnel-chart-bar"]')
    expect(bars.length).toBe(2)
    expect((bars[0] as HTMLElement).style.width).toBe("100%")
    expect((bars[1] as HTMLElement).style.width).toBe("12%")
    expect(screen.getByText(/12,000/)).toBeTruthy()
    expect(screen.getByText(/5%/)).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<FunnelChart stages={[]} />)
    expect(screen.getByText("No funnel stages yet.")).toBeTruthy()
  })

  it("example hands over permanently on interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(screen.getByText("Visits"))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
