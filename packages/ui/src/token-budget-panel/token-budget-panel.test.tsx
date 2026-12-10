import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenBudgetPanel } from "./token-budget-panel"
import { TokenBudgetPanelExample } from "./examples/token-budget-panel"

describe("TokenBudgetPanel", () => {
  it("summarises used, limit, remaining, and percent", () => {
    const { container } = render(
      <TokenBudgetPanel
        limit={32000}
        segments={[
          { label: "System prompt", tokens: 4200 },
          { label: "History", tokens: 18400 },
        ]}
      />,
    )
    expect(screen.getByText("System prompt")).toBeTruthy()
    expect(screen.getByText("22.6K")).toBeTruthy()
    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("71")
    expect(bar.getAttribute("aria-valuetext")).toContain("71%")
    expect(container.querySelector('[data-slot="token-budget-panel"]')?.getAttribute("data-status")).toBe("within")
  })

  it("turns near-limit at the warning threshold", () => {
    const { container } = render(<TokenBudgetPanel limit={10000} segments={[{ label: "History", tokens: 8600 }]} />)
    expect(container.querySelector('[data-slot="token-budget-panel"]')?.getAttribute("data-status")).toBe("near")
    expect(screen.getByText("Near limit")).toBeTruthy()
  })

  it("updates used tokens from the interactive example", () => {
    render(<TokenBudgetPanelExample />)
    const before = screen.getByRole("progressbar").getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase system tokens" }))
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).not.toBe(before)
  })
})
