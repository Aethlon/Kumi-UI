import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CompactBreakdown } from "./compact-breakdown"
import Example from "./examples/compact-breakdown"

const PERIODS = [
  {
    id: "7d",
    label: "7D",
    total: "$142.80",
    items: [
      { name: "Orchestration", value: 68, formatted: "$68.00" },
      { name: "Verification", value: 49, formatted: "$49.00" },
      { name: "Search tools", value: 25.8, formatted: "$25.80" },
    ],
  },
  {
    id: "30d",
    label: "30D",
    total: "$590.40",
    items: [
      { name: "Verification", value: 280, formatted: "$280.00" },
      { name: "Orchestration", value: 210, formatted: "$210.00" },
      { name: "Search tools", value: 100.4, formatted: "$100.40" },
    ],
  },
]

describe("compact-breakdown", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("switches period, total and segment widths with a 44px press target", () => {
    const { container } = render(<CompactBreakdown periods={PERIODS} />)
    expect(screen.getByText("$142.80")).toBeTruthy()
    const button30d = screen.getByRole("button", { name: "30D" })
    expect(button30d).toHaveAttribute("aria-pressed", "false")
    expect(button30d.className).toContain("min-h-11")
    expect(button30d.className).toContain("active:scale-[0.98]")

    const orchestration = container.querySelector<HTMLElement>('[data-breakdown-segment="Orchestration"]')
    expect(orchestration).toBeTruthy()

    fireEvent.click(button30d)
    expect(button30d).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByText("$590.40")).toBeTruthy()
    // 210 / 590.40 = 35.58% of the bar, printed beside the segment name.
    expect(orchestration?.style.width).toContain("35.5")
    expect(screen.getByText("$210.00")).toBeTruthy()
  })

  it("keeps each category on one hue across periods", () => {
    const { container, rerender } = render(<CompactBreakdown periods={PERIODS} />)
    const before = container.querySelector<HTMLElement>('[data-breakdown-segment="Orchestration"]')
      ?.style.backgroundColor
    fireEvent.click(screen.getByRole("button", { name: "30D" }))
    const after = container.querySelector<HTMLElement>('[data-breakdown-segment="Orchestration"]')
      ?.style.backgroundColor
    expect(before).toBeTruthy()
    expect(after).toBe(before)
    rerender(<CompactBreakdown periods={PERIODS} />)
    expect(container.querySelectorAll("[data-breakdown-segment]").length).toBe(3)
  })

  it("living example hands over permanently on period press", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    const button30d = screen.getByRole("button", { name: "30D" })
    fireEvent.pointerDown(button30d)
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
    fireEvent.click(button30d)
    expect(screen.getByText("$590.40")).toBeTruthy()
    expect(stage).toHaveAttribute("data-autoplay", "handed-over")
  })
})
