import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BudgetBar } from "./budget-bar"
import { BudgetBarExample } from "./examples/budget-bar"

describe("BudgetBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<BudgetBar label="Monthly budget" spent={820} budget={1200} />)
    expect(screen.getByText("Monthly budget")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("820")
    expect(meter.getAttribute("aria-valuemax")).toBe("1200")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Monthly budget")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<BudgetBar label="Monthly budget" spent={820} budget={1200} />)
    expect(container.querySelector('[data-slot="budget-bar"]')).toBeTruthy()
  })

  it("turns amber past the warning threshold", () => {
    const { container } = render(<BudgetBar label="Monthly budget" spent={1100} budget={1200} />)
    expect(container.querySelector('[data-slot="budget-bar"]')?.getAttribute("data-tone")).toBe("amber")
  })

  it("prints the over-budget word with the rose tone and clamps the meter", () => {
    const { container } = render(<BudgetBar label="Q3 campaign" spent={1350} budget={1200} />)
    expect(screen.getByText(/OVER BY \$150/)).toBeTruthy()
    expect(container.querySelector('[data-slot="budget-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("1200")
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("$1,350 of $1,200")
  })

  it("living example starts in the first stage and hands over on pointer interaction", () => {
    const { container } = render(<BudgetBarExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("420")
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
