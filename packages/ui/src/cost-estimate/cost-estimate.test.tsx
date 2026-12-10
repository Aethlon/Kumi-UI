import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CostEstimate } from "./cost-estimate"
import { formatCost } from "./cost-estimate.utils"
import Example from "./examples/cost-estimate"

describe("cost-estimate", () => {
  it("renders the interactive example and recomputes on tier change", () => {
    render(<Example />)
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Opus/ }))
    expect(screen.getByText("$0.0150/1k", { exact: false })).toBeTruthy()
    expect(
      (screen.getByRole("button", { name: /Opus/ }) as HTMLButtonElement).getAttribute(
        "aria-pressed",
      ),
    ).toBe("true")
  })

  it("formats amounts by magnitude", () => {
    expect(formatCost(0)).toBe("$0.0000")
    expect(formatCost(0.005)).toBe("$0.0050")
    expect(formatCost(1.234)).toBe("$1.23")
  })

  it("multiplies tokens by rate and flags budgets", () => {
    const { container } = render(<CostEstimate tokens={2000} ratePer1K={0.003} budget={0.005} />)
    expect(screen.getByText("$0.0060")).toBeTruthy()
    expect(screen.getByText(/over/)).toBeTruthy()
    expect(container.querySelector('[data-slot="cost-estimate"]')?.getAttribute("data-over-budget")).toBe("true")
    expect(container.querySelector(".bg-rx-rose")).toBeTruthy()
  })

  it("uses explicit tokens over text", () => {
    render(<CostEstimate text="hello world hello world" tokens={1000} ratePer1K={0.01} />)
    expect(screen.getByText(/~1,000 tokens/)).toBeTruthy()
    expect(screen.getByText("$0.010")).toBeTruthy()
  })
})
