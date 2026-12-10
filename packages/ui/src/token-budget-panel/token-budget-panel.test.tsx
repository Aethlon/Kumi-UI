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
    const { container } = render(<TokenBudgetPanelExample />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    const before = screen.getByRole("progressbar").getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase system tokens" }))
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).not.toBe(before)
  })

  it("grows the segmented bar once on mount and keeps the final widths", () => {
    const { container } = render(
      <TokenBudgetPanel
        limit={32000}
        segments={[
          { label: "System prompt", tokens: 4200 },
          { label: "History", tokens: 18400 },
        ]}
      />,
    )
    const bar = screen.getByRole("progressbar")
    const segments = [...bar.querySelectorAll("span")]
    const widths = segments.map((node) => parseFloat(node.style.width))
    expect(widths[0]).toBeCloseTo(13.125)
    expect(widths[1]).toBeCloseTo(57.5)
    for (const node of segments) {
      expect(node.className).toContain("transition-[width]")
      expect(node.className).toContain("motion-reduce:transition-none")
    }
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("colors the status indicator and rolls the stat values", () => {
    const { container } = render(
      <TokenBudgetPanel limit={10000} segments={[{ label: "History", tokens: 8600 }]} />,
    )
    const panel = container.querySelector('[data-slot="token-budget-panel"]')
    expect(panel?.getAttribute("data-status")).toBe("near")
    expect(panel?.querySelector(".bg-rx-amber")).toBeTruthy()
    const used = screen.getAllByText("8.6K")[0]
    expect(used.className).toContain("motion-safe:animate-")
    expect(used.className).toContain("motion-reduce:animate-none")
    expect(container.querySelector(".grid-cols-2")).toBeTruthy()
  })
})
